import Image from 'next/image';
import Link from 'next/link';
import styles from './Sidebar.module.css';

const playlists = [
  {
    id: 2,
    src: '/img/playlist01.png',
    alt: 'Плейлист дня',
  },
  {
    id: 3,
    src: '/img/playlist02.png',
    alt: '100 танцевальных хитов',
  },
  {
    id: 4,
    src: '/img/playlist03.png',
    alt: 'Инди-заряд',
  },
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
            <div key={playlist.id} className={styles.sidebarItem}>
              <Link
                className={styles.sidebarLink}
                href={`/music/playlist/${playlist.id}`}
              >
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
