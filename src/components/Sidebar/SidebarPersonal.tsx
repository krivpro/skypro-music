'use client';

import { useRouter } from 'next/navigation';
import { logout } from '@/store/features/authSlice';
import { setFavoriteTracks } from '@/store/features/trackSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import {
  AUTH_REFRESH_KEY,
  AUTH_TOKEN_KEY,
} from '@/lib/constants';
import { getUsernameFromToken } from '@/utils/getUsernameFromToken';
import styles from './Sidebar.module.css';

export default function SidebarPersonal() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isAuth, access } = useAppSelector((state) => state.auth);

  const displayName = isAuth
    ? getUsernameFromToken(access) ?? 'Пользователь'
    : null;

  const handleLogout = () => {
    if (!isAuth) {
      router.push('/auth/signin');
      return;
    }

    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_REFRESH_KEY);
    dispatch(logout());
    dispatch(setFavoriteTracks([]));
    router.replace('/music/main');
  };

  return (
    <div className={styles.sidebarPersonal}>
      {displayName ? (
        <p className={styles.sidebarPersonalName}>{displayName}</p>
      ) : null}
      <button
        type="button"
        className={styles.sidebarIcon}
        aria-label={isAuth ? 'Выйти' : 'Войти'}
        onClick={handleLogout}
      >
        <svg className={styles.sidebarIconSvg} viewBox="0 0 40 40">
          <use xlinkHref="/img/icon/sprite.svg#logout" />
        </svg>
      </button>
    </div>
  );
}
