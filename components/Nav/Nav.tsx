import classNames from 'classnames';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Nav.module.css';

export default function Nav() {
  return (
    <nav className={styles.mainNav}>
      <div className={styles.navLogo}>
        <Image
          width={114}
          height={17}
          className={styles.logoImage}
          src="/img/logo.png"
          alt="logo"
          priority
        />
      </div>
      <input
        type="checkbox"
        id="nav-toggle"
        className={styles.navToggle}
        defaultChecked
      />
      <label
        htmlFor="nav-toggle"
        className={classNames(styles.navBurger, 'btn')}
      >
        <span className={styles.burgerLine} />
        <span className={styles.burgerLine} />
        <span className={styles.burgerLine} />
      </label>
      <div className={styles.navMenu}>
        <ul className={styles.menuList}>
          <li className={styles.menuItem}>
            <Link href="/music/main" className={styles.menuLink}>
              Главное
            </Link>
          </li>
          <li className={styles.menuItem}>
            <Link href="/music/main" className={styles.menuLink}>
              Мой плейлист
            </Link>
          </li>
          <li className={styles.menuItem}>
            <Link href="/auth/signin" className={styles.menuLink}>
              Войти
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
