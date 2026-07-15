'use client';

import Link from 'next/link';
import { useLogout } from '@/hooks/useLogout';
import { useAppSelector } from '@/store/store';
import styles from './Nav.module.css';

export default function NavMenu() {
  const routerLogout = useLogout();
  const { isAuth } = useAppSelector((state) => state.auth);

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
            onClick={routerLogout}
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
