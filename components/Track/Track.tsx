'use client';

import classNames from 'classnames';
import Link from 'next/link';
import LikeButton from '@/components/LikeButton/LikeButton';
import { Track as TrackType } from '@/types/Track.types';
import { formatTime } from '@/utils/formatTime';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { setCurrentTrack } from '@/store/features/trackSlice';
import { playTrackAudio } from '@/lib/audioElement';
import styles from './Track.module.css';

type TrackProps = TrackType;

export default function Track(track: TrackProps) {
  const dispatch = useAppDispatch();
  const { currentTrack, isPlaying } = useAppSelector((state) => state.tracks);

  const isCurrentTrack = currentTrack?._id === track._id;
  const isActive = isCurrentTrack && isPlaying;

  const handleTrackClick = () => {
    dispatch(setCurrentTrack(track));
    playTrackAudio(track.track_file);
  };

  return (
    <div className={styles.playlistItem} onClick={handleTrackClick}>
      <div className={styles.playlistTrack}>
        <div className={styles.trackTitle}>
          <div className={styles.trackTitleImage}>
            {isCurrentTrack ? (
              <span
                className={classNames(styles.trackTitleDot, {
                  [styles.trackTitleDotActive]: isActive,
                })}
              />
            ) : (
              <svg className={styles.trackTitleSvg}>
                <use xlinkHref="/img/icon/sprite.svg#icon-note" />
              </svg>
            )}
          </div>
          <div>
            <Link
              className={styles.trackTitleLink}
              href="#"
              onClick={(event) => event.preventDefault()}
            >
              {track.name}
              <span className={styles.trackTitleSpan} />
            </Link>
          </div>
        </div>
        <div className={styles.trackAuthor}>
          <Link
            className={styles.trackAuthorLink}
            href="#"
            onClick={(event) => event.preventDefault()}
          >
            {track.author}
          </Link>
        </div>
        <div className={styles.trackAlbum}>
          <Link
            className={styles.trackAlbumLink}
            href="#"
            onClick={(event) => event.preventDefault()}
          >
            {track.album}
          </Link>
        </div>
        <div className={styles.trackTime}>
          <LikeButton
            track={track}
            className={styles.trackLikeButton}
            svgClassName={styles.trackTimeSvg}
            showCount={false}
          />
          <span className={styles.trackTimeText}>
            {formatTime(track.duration_in_seconds)}
          </span>
        </div>
      </div>
    </div>
  );
}
