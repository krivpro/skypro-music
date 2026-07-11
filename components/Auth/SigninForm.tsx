'use client';

import { FormEvent, useState } from 'react';
import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AUTH_REFRESH_KEY,
  AUTH_TOKEN_KEY,
} from '@/lib/constants';
import { loginUser } from '@/services/authApi';
import { getFavoriteTracks } from '@/services/likesApi';
import { ApiError } from '@/services/fetchApi';
import { setTokens } from '@/store/features/authSlice';
import { setFavoriteTracks } from '@/store/features/trackSlice';
import { useAppDispatch } from '@/store/store';
import styles from '@/app/auth/signin/signin.module.css';

export default function SigninForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    try {
      const data = await loginUser({ email, password });

      localStorage.setItem(AUTH_TOKEN_KEY, data.access);
      localStorage.setItem(AUTH_REFRESH_KEY, data.refresh);
      dispatch(setTokens(data));

      try {
        const favorites = await getFavoriteTracks(data.access);
        dispatch(setFavoriteTracks(favorites));
      } catch {
        dispatch(setFavoriteTracks([]));
      }

      router.push('/music/main');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
        return;
      }

      setError('Произошла ошибка при выполнении запроса');
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.containerEnter}>
        <div className={styles.modal__block}>
          <form className={styles.modal__form} onSubmit={handleSubmit}>
            <Link href="/music/main">
              <div className={styles.modal__logo}>
                <Image
                  src="/img/logo_modal.png"
                  alt="logo"
                  width={140}
                  height={21}
                />
              </div>
            </Link>
            <input
              className={classNames(styles.modal__input, styles.login)}
              type="email"
              name="email"
              placeholder="Почта"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <input
              className={classNames(styles.modal__input)}
              type="password"
              name="password"
              placeholder="Пароль"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <div className={styles.errorContainer}>{error}</div>
            <button type="submit" className={styles.modal__btnEnter}>
              Войти
            </button>
            <Link href="/auth/signup" className={styles.modal__btnSignup}>
              Зарегистрироваться
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
