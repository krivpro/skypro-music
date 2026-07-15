'use client';

import { useRouter } from 'next/navigation';
import { useLogout } from '@/hooks/useLogout';
import { useAppSelector } from '@/store/store';
import { getUsernameFromToken } from '@/utils/getUsernameFromToken';
import styles from './Sidebar.module.css';

export default function SidebarPersonal() {
  const router = useRouter();
  const logoutUser = useLogout();
  const { isAuth, access } = useAppSelector((state) => state.auth);

  const displayName = isAuth
    ? getUsernameFromToken(access) ?? 'Пользователь'
    : null;

  const handleAuthAction = () => {
    if (!isAuth) {
      router.push('/auth/signin');
      return;
    }

    logoutUser();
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
        onClick={handleAuthAction}
      >
        <svg className={styles.sidebarIconSvg} viewBox="0 0 40 40">
          <use xlinkHref="/img/icon/sprite.svg#logout" />
        </svg>
      </button>
    </div>
  );
}
