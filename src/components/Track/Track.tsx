'use client';

import classNames from 'classnames';
import LikeButton from '@/components/LikeButton/LikeButton';
import { formatTime } from '@/utils/formatTime';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { setCurrentTrack } from '@/store/features/trackSlice';
import { playTrackAudio } from '@/lib/audioElement';
import { TrackProps } from './types';
import styles from './Track.module.css';

export default function Track({ playlist, ...track }: TrackProps) {
  const dispatch = useAppDispatch();
  const { currentTrack, isPlaying } = useAppSelector((state) => state.tracks);

  const isCurrentTrack = currentTrack?._id === track._id;
  const isActive = isCurrentTrack && isPlaying;

  const handleTrackClick = () => {
    dispatch(setCurrentTrack({ track, playlist }));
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
            <span className={styles.trackTitleLink}>
              {track.name}
              <span className={styles.trackTitleSpan} />
            </span>
          </div>
        </div>
        <div className={styles.trackAuthor}>
          <span className={styles.trackAuthorLink}>{track.author}</span>
        </div>
        <div className={styles.trackAlbum}>
          <span className={styles.trackAlbumLink}>{track.album}</span>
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
