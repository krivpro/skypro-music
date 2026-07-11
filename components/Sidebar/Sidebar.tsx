import Link from 'next/link';
import SidebarPersonal from './SidebarPersonal';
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
      <SidebarPersonal />
      <div className={styles.sidebarBlock}>
        <div className={styles.sidebarList}>
          {playlists.map((playlist) => (
            <div key={playlist.id} className={styles.sidebarItem}>
              <Link
                className={styles.sidebarLink}
                href={`/music/playlist/${playlist.id}`}
              >
                <img
                  className={styles.sidebarImg}
                  src={playlist.src}
                  alt={playlist.alt}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
