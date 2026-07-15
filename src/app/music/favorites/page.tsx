'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Centerblock from '@/components/Centerblock/Centerblock';
import PlaylistInitializer from '@/components/PlaylistInitializer/PlaylistInitializer';
import { useAppSelector } from '@/store/store';

export default function FavoritesPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const { isAuth, isInitialized } = useAppSelector((state) => state.auth);
  const { favoriteTracks } = useAppSelector((state) => state.tracks);
  const hasCheckedAccess = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !isInitialized || hasCheckedAccess.current) {
      return;
    }

    hasCheckedAccess.current = true;

    if (!isAuth) {
      router.replace('/auth/signin');
    }
  }, [mounted, isAuth, isInitialized, router]);

  if (!mounted || !isInitialized) {
    return <p>Загрузка...</p>;
  }

  if (!isAuth) {
    return null;
  }

  return (
    <>
      <PlaylistInitializer tracks={favoriteTracks} />
      <Centerblock tracks={favoriteTracks} title="Мой плейлист" />
    </>
  );
}
