'use client';

import { FormEvent, useState } from 'react';
import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { API_ERROR_MESSAGES } from '@/lib/errorMessages';
import { signupUser } from '@/services/authApi';
import { ApiError } from '@/services/fetchApi';
import styles from './Auth.module.css';

export default function SignupForm() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');

    try {
      await signupUser({
        email,
        username: email,
        password,
        password_repeat: repeatPassword,
      });
      router.push('/auth/signin');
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
              className={classNames(styles.modalInput, styles.signupInput)}
              type="email"
              name="email"
              placeholder="Почта"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <input
              className={classNames(styles.modalInput, styles.signupInput)}
              type="password"
              name="password"
              placeholder="Пароль"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <input
              className={classNames(styles.modalInput, styles.signupInput)}
              type="password"
              name="password_repeat"
              placeholder="Повторите пароль"
              value={repeatPassword}
              onChange={(event) => setRepeatPassword(event.target.value)}
              required
            />
            <div className={styles.errorContainer}>{errorMessage}</div>
            <button
              type="submit"
              className={classNames(
                styles.modalBtnPrimary,
                styles.modalBtnSignupSubmit,
              )}
            >
              Зарегистрироваться
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
