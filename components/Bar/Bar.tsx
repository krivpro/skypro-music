'use client';

import classNames from 'classnames';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import {
  pauseTrackAudio,
  playTrackAudio,
  registerAudioElement,
  resumeTrackAudio,
} from '@/lib/audioElement';
import { setIsPlaying, togglePlay } from '@/store/features/trackSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import styles from './Bar.module.css';

export default function Bar() {
  const dispatch = useAppDispatch();
  const { currentTrack, isPlaying } = useAppSelector((state) => state.tracks);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    registerAudioElement(audioRef.current);

    return () => {
      registerAudioElement(null);
    };
  }, []);

  useEffect(() => {
    if (!currentTrack || !audioRef.current) {
      return;
    }

    audioRef.current.src = currentTrack.track_file;
  }, [currentTrack]);

  const handleTogglePlay = () => {
    if (!currentTrack) {
      return;
    }

    if (isPlaying) {
      pauseTrackAudio();
      dispatch(setIsPlaying(false));
    } else {
      resumeTrackAudio();
      dispatch(setIsPlaying(true));
    }
  };

  return (
    <div className={styles.bar}>
      <audio ref={audioRef} className={styles.audio} />
      <div className={styles.barContent}>
        <div className={styles.barPlayerProgress} />
        <div className={styles.barPlayerBlock}>
          <div className={styles.barPlayer}>
            <div className={styles.playerControls}>
              <div className={styles.playerBtnPrev}>
                <svg className={styles.playerBtnPrevSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-prev" />
                </svg>
              </div>
              <div
                className={classNames(styles.playerBtnPlay, 'btn')}
                onClick={handleTogglePlay}
              >
                <svg className={styles.playerBtnPlaySvg}>
                  <use
                    xlinkHref={`/img/icon/sprite.svg#icon-${isPlaying ? 'pause' : 'play'}`}
                  />
                </svg>
              </div>
              <div className={styles.playerBtnNext}>
                <svg className={styles.playerBtnNextSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-next" />
                </svg>
              </div>
              <div className={classNames(styles.playerBtnRepeat, 'btnIcon')}>
                <svg className={styles.playerBtnRepeatSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-repeat" />
                </svg>
              </div>
              <div className={classNames(styles.playerBtnShuffle, 'btnIcon')}>
                <svg className={styles.playerBtnShuffleSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-shuffle" />
                </svg>
              </div>
            </div>

            <div className={styles.playerTrackPlay}>
              <div className={styles.trackPlayContain}>
                <div className={styles.trackPlayImage}>
                  <svg className={styles.trackPlaySvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-note" />
                  </svg>
                </div>
                <div className={styles.trackPlayAuthor}>
                  <Link className={styles.trackPlayAuthorLink} href="#">
                    {currentTrack?.name ?? 'Выберите трек'}
                  </Link>
                </div>
                <div className={styles.trackPlayAlbum}>
                  <Link className={styles.trackPlayAlbumLink} href="#">
                    {currentTrack?.author ?? ''}
                  </Link>
                </div>
              </div>

              <div className={styles.trackPlayLikeDis}>
                <div className={classNames(styles.trackPlayLike, 'btnIcon')}>
                  <svg className={styles.trackPlayLikeSvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-like" />
                  </svg>
                </div>
                <div className={classNames(styles.trackPlayDislike, 'btnIcon')}>
                  <svg className={styles.trackPlayDislikeSvg}>
                    <use xlinkHref="/img/icon/sprite.svg#icon-dislike" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className={styles.barVolumeBlock}>
            <div className={styles.volumeContent}>
              <div className={styles.volumeImage}>
                <svg className={styles.volumeSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-volume" />
                </svg>
              </div>
              <div className={classNames(styles.volumeProgress, 'btn')}>
                <input
                  className={classNames(styles.volumeProgressLine, 'btn')}
                  type="range"
                  name="range"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
