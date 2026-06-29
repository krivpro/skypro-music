import Image from 'next/image';
import Link from 'next/link';
import styles from './Sidebar.module.css';

const playlists = [
  { src: '/img/playlist01.png', alt: "day's playlist" },
  { src: '/img/playlist02.png', alt: "day's playlist" },
  { src: '/img/playlist03.png', alt: "day's playlist" },
];

export default function Sidebar() {
  return (
    <div className={styles.mainSidebar}>
      <div className={styles.sidebarPersonal}>
        <p className={styles.sidebarPersonalName}>Sergey.Ivanov</p>
        <div className={styles.sidebarIcon}>
          <svg>
            <use xlinkHref="/img/icon/sprite.svg#logout" />
          </svg>
        </div>
      </div>
      <div className={styles.sidebarBlock}>
        <div className={styles.sidebarList}>
          {playlists.map((playlist) => (
            <div key={playlist.src} className={styles.sidebarItem}>
              <Link className={styles.sidebarLink} href="#">
                <Image
                  className={styles.sidebarImg}
                  src={playlist.src}
                  alt={playlist.alt}
                  width={250}
                  height={150}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
