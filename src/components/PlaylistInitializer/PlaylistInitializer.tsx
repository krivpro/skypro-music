'use client';

import { useEffect } from 'react';
import { setPlaylist } from '@/store/features/trackSlice';
import { useAppDispatch } from '@/store/store';
import { PlaylistInitializerProps } from './types';

export default function PlaylistInitializer({
  tracks,
}: PlaylistInitializerProps) {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(setPlaylist(tracks));
  }, [dispatch, tracks]);

  return null;
}
