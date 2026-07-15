'use client';

import { useEffect } from 'react';
import { getStoredTokens } from '@/lib/authStorage';
import { getFavoriteTracks } from '@/services/likesApi';
import { initAuthFromStorage } from '@/store/features/authSlice';
import { setFavoriteTracks } from '@/store/features/trackSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { withReauth } from '@/utils/withReauth';

export default function AuthInitializer() {
  const dispatch = useAppDispatch();
  const { isAuth, access, refresh, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    dispatch(initAuthFromStorage(getStoredTokens()));
  }, [dispatch]);

  useEffect(() => {
    if (!isInitialized || !isAuth || !access || !refresh) {
      return;
    }

    withReauth(getFavoriteTracks, refresh, dispatch, access)
      .then((tracks) => {
        dispatch(setFavoriteTracks(tracks));
      })
      .catch(() => {
        dispatch(setFavoriteTracks([]));
      });
  }, [access, dispatch, isAuth, isInitialized, refresh]);

  return null;
}
