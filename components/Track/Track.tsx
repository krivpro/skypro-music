import Link from 'next/link';
import { Track as TrackType } from '@/types/Track.types';
import { formatTime } from '@/utils/formatTime';
import styles from './Track.module.css';

type TrackProps = Pick<
  TrackType,
  '_id' | 'name' | 'author' | 'album' | 'duration_in_seconds'
>;

export default function Track({
  name,
  author,
  album,
  duration_in_seconds,
}: TrackProps) {
  return (
    <div className={styles.playlistItem}>
      <div className={styles.playlistTrack}>
        <div className={styles.trackTitle}>
          <div className={styles.trackTitleImage}>
            <svg className={styles.trackTitleSvg}>
              <use xlinkHref="/img/icon/sprite.svg#icon-note" />
            </svg>
          </div>
          <div>
            <Link className={styles.trackTitleLink} href="#">
              {name}
              <span className={styles.trackTitleSpan} />
            </Link>
          </div>
        </div>
        <div className={styles.trackAuthor}>
          <Link className={styles.trackAuthorLink} href="#">
            {author}
          </Link>
        </div>
        <div className={styles.trackAlbum}>
          <Link className={styles.trackAlbumLink} href="#">
            {album}
          </Link>
        </div>
        <div className={styles.trackTime}>
          <svg className={styles.trackTimeSvg}>
            <use xlinkHref="/img/icon/sprite.svg#icon-like" />
          </svg>
          <span className={styles.trackTimeText}>
            {formatTime(duration_in_seconds)}
          </span>
        </div>
      </div>
    </div>
  );
}
