import Link from 'next/link';
import SidebarPersonal from './SidebarPersonal';
import { SIDEBAR_PLAYLISTS } from './constants';
import styles from './Sidebar.module.css';

export default function Sidebar() {
  return (
    <div className={styles.mainSidebar}>
      <SidebarPersonal />
      <div className={styles.sidebarBlock}>
        <div className={styles.sidebarList}>
          {SIDEBAR_PLAYLISTS.map((playlist) => (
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
