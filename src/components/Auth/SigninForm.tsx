'use client';

import { FormEvent, useState } from 'react';
import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { saveTokens } from '@/lib/authStorage';
import { API_ERROR_MESSAGES } from '@/lib/errorMessages';
import { loginUser } from '@/services/authApi';
import { ApiError } from '@/services/fetchApi';
import { setTokens } from '@/store/features/authSlice';
import { useAppDispatch } from '@/store/store';
import styles from './Auth.module.css';

export default function SigninForm() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    try {
      const tokens = await loginUser({ email, password });

      saveTokens(tokens);
      dispatch(setTokens(tokens));
      router.push('/music/main');
    } catch (error) {
      if (error instanceof ApiError) {
        setErrorMessage(error.message);
        return;
      }

      setErrorMessage(API_ERROR_MESSAGES.REQUEST_FAILED);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.containerEnter}>
        <div className={styles.modalBlock}>
          <form className={styles.modalForm} onSubmit={handleSubmit}>
            <Link href="/music/main">
              <div className={styles.modalLogo}>
                <Image
                  src="/img/logo_modal.png"
                  alt="logo"
                  width={140}
                  height={21}
                />
              </div>
            </Link>
            <input
              className={classNames(styles.modalInput, styles.loginInput)}
              type="email"
              name="email"
              placeholder="Почта"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <input
              className={styles.modalInput}
              type="password"
              name="password"
              placeholder="Пароль"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <div className={styles.errorContainer}>{errorMessage}</div>
            <button
              type="submit"
              className={classNames(styles.modalBtnPrimary, styles.modalBtnEnter)}
            >
              Войти
            </button>
            <Link href="/auth/signup" className={styles.modalBtnSecondary}>
              Зарегистрироваться
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}
