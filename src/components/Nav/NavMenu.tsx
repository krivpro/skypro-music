'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { logout } from '@/store/features/authSlice';
import { setFavoriteTracks } from '@/store/features/trackSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import {
  AUTH_REFRESH_KEY,
  AUTH_TOKEN_KEY,
} from '@/lib/constants';
import styles from '../Nav/Nav.module.css';

export default function NavMenu() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isAuth } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(AUTH_REFRESH_KEY);
    dispatch(logout());
    dispatch(setFavoriteTracks([]));
    router.replace('/music/main');
  };

  return (
    <ul className={styles.menuList}>
      <li className={styles.menuItem}>
        <Link href="/music/main" className={styles.menuLink}>
          Главное
        </Link>
      </li>
      <li className={styles.menuItem}>
        <Link href="/music/favorites" className={styles.menuLink}>
          Мой плейлист
        </Link>
      </li>
      <li className={styles.menuItem}>
        {isAuth ? (
          <button
            type="button"
            className={styles.menuButton}
            onClick={handleLogout}
          >
            Выйти
          </button>
        ) : (
          <Link href="/auth/signin" className={styles.menuLink}>
            Войти
          </Link>
        )}
      </li>
    </ul>
  );
}
