'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { clearTokens } from '@/lib/authStorage';
import { logout } from '@/store/features/authSlice';
import { setFavoriteTracks } from '@/store/features/trackSlice';
import { useAppDispatch } from '@/store/store';

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  return useCallback(() => {
    clearTokens();
    dispatch(logout());
    dispatch(setFavoriteTracks([]));
    router.replace('/music/main');
  }, [dispatch, router]);
};
