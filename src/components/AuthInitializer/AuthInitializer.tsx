'use client';

import { useEffect } from 'react';
import { initAuthFromStorage } from '@/store/features/authSlice';
import { setFavoriteTracks } from '@/store/features/trackSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import {
  AUTH_REFRESH_KEY,
  AUTH_TOKEN_KEY,
} from '@/lib/constants';
import { getFavoriteTracks } from '@/services/likesApi';
import { withReauth } from '@/utils/withReauth';

export default function AuthInitializer() {
  const dispatch = useAppDispatch();
  const { isAuth, access, refresh, isInitialized } = useAppSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    const storedAccess = localStorage.getItem(AUTH_TOKEN_KEY);
    const storedRefresh = localStorage.getItem(AUTH_REFRESH_KEY);

    if (storedAccess && storedRefresh) {
      dispatch(
        initAuthFromStorage({
          access: storedAccess,
          refresh: storedRefresh,
        }),
      );
    } else {
      dispatch(initAuthFromStorage(null));
    }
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
