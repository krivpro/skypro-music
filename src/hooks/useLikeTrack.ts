'use client';

import { useCallback, useMemo, useState } from 'react';
import { API_ERROR_MESSAGES } from '@/lib/errorMessages';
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
import { useHasMounted } from './useHasMounted';
import { UseLikeTrackReturn } from './types';

export const useLikeTrack = (track: Track | null): UseLikeTrackReturn => {
  const { favoriteTracks, playlist } = useAppSelector((state) => state.tracks);
  const { access, refresh, isAuth } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const hasMounted = useHasMounted();

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const userId = useMemo(
    () => (access ? getUserIdFromToken(access) : null),
    [access],
  );

  const resolvedTrack = useMemo(() => {
    if (!track) {
      return null;
    }

    return (
      playlist.find((item) => isSameTrackId(item._id, track._id)) ??
      favoriteTracks.find((item) => isSameTrackId(item._id, track._id)) ??
      track
    );
  }, [favoriteTracks, playlist, track]);

  const isLiked =
    hasMounted && isTrackLikedByUser(resolvedTrack, userId, favoriteTracks);
  const likesCount =
    resolvedTrack?.staredUser?.length ?? track?.staredUser?.length ?? 0;

  const toggleLike = useCallback(() => {
    if (!track || !resolvedTrack) {
      return;
    }

    if (!isAuth || !access || userId === null) {
      setErrorMessage(API_ERROR_MESSAGES.NOT_AUTHORIZED);
      return;
    }

    const actionApi = isLiked ? removeLike : addLike;
    const actionSlice = isLiked ? removeLikedTrack : addLikedTrack;
    const nextIsLiked = !isLiked;

    setIsLoading(true);
    setErrorMessage(null);

    withReauth(
      (token) => actionApi(token, track._id),
      refresh,
      dispatch,
      access,
    )
      .then(() => {
        const updatedTrack = updateTrackLikeState(
          resolvedTrack,
          userId,
          nextIsLiked,
        );

        dispatch(actionSlice(updatedTrack));
      })
      .catch((error) => {
        if (error instanceof ApiError) {
          setErrorMessage(error.message);
          return;
        }

        setErrorMessage(API_ERROR_MESSAGES.TRY_LATER);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, [
    access,
    resolvedTrack,
    dispatch,
    isAuth,
    isLiked,
    refresh,
    track,
    userId,
  ]);

  return {
    isLoading,
    errorMessage,
    toggleLike,
    isLiked,
    likesCount,
  };
};
