'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { addLike, removeLike } from '@/services/likesApi';
import { ApiError } from '@/services/fetchApi';
import {
  addLikedTrack,
  removeLikedTrack,
} from '@/store/features/trackSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { Track } from '@/types/Track.types';
import { isSameTrackId } from '@/utils/dedupeTracks';
import { getUserIdFromToken } from '@/utils/getUsernameFromToken';
import {
  isTrackLikedByUser,
  updateTrackLikeState,
} from '@/utils/trackLike';
import { withReauth } from '@/utils/withReauth';

type UseLikeTrackReturn = {
  isLoading: boolean;
  errorMsg: string | null;
  toggleLike: () => void;
  isLike: boolean;
  likesCount: number;
};

export const useLikeTrack = (track: Track | null): UseLikeTrackReturn => {
  const { favoriteTracks, playlist } = useAppSelector((state) => state.tracks);
  const { access, refresh, isAuth } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  // SSR и первый клиентский рендер должны совпасть: auth/лайки живут в клиентском Redux.
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  const userId = useMemo(
    () => (access ? getUserIdFromToken(access) : null),
    [access],
  );

  const actualTrack = useMemo(() => {
    if (!track) {
      return null;
    }

    return (
      playlist.find((item: Track) => isSameTrackId(item._id, track._id)) ??
      favoriteTracks.find((item: Track) =>
        isSameTrackId(item._id, track._id),
      ) ??
      track
    );
  }, [favoriteTracks, playlist, track]);

  const isLike =
    hasMounted && isTrackLikedByUser(actualTrack, userId, favoriteTracks);
  const likesCount = actualTrack?.staredUser?.length ?? track?.staredUser?.length ?? 0;

  const toggleLike = useCallback(() => {
    if (!track || !actualTrack) {
      return;
    }

    if (!isAuth || !access || userId === null) {
      setErrorMsg('Нет авторизации');
      return;
    }

    const actionApi = isLike ? removeLike : addLike;
    const actionSlice = isLike ? removeLikedTrack : addLikedTrack;
    const nextIsLiked = !isLike;

    setIsLoading(true);
    setErrorMsg(null);

    withReauth(
      (token) => actionApi(token, track._id),
      refresh,
      dispatch,
      access,
    )
      .then(() => {
        const updatedTrack = updateTrackLikeState(
          actualTrack,
          userId,
          nextIsLiked,
        );

        dispatch(actionSlice(updatedTrack));
      })
      .catch((error) => {
        if (error instanceof ApiError) {
          setErrorMsg(error.message);
          return;
        }

        setErrorMsg('Произошла ошибка. Попробуйте позже');
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [
    access,
    actualTrack,
    dispatch,
    isAuth,
    isLike,
    refresh,
    track,
    userId,
  ]);

  return {
    isLoading,
    errorMsg,
    toggleLike,
    isLike,
    likesCount,
  };
};
