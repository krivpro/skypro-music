'use client';

import classNames from 'classnames';
import Link from 'next/link';
import { ChangeEvent, useEffect, useRef } from 'react';
import ProgressBar from '@/components/ProgressBar/ProgressBar';
import LikeButton from '@/components/LikeButton/LikeButton';
import {
  pauseTrackAudio,
  registerAudioElement,
  resumeTrackAudio,
} from '@/lib/audioElement';
import {
  nextTrack,
  prevTrack,
  setCurrentTime,
  setDuration,
  setIsPlaying,
  setVolume,
  toggleRepeat,
  toggleShuffle,
} from '@/store/features/trackSlice';
import { useAppDispatch, useAppSelector } from '@/store/store';
import { formatTime } from '@/utils/formatTime';
import styles from './Bar.module.css';

export default function Bar() {
  const dispatch = useAppDispatch();
  const {
    currentTrack,
    isPlaying,
    isShuffle,
    isRepeat,
    volume,
    currentTime,
    duration,
  } = useAppSelector((state) => state.tracks);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    registerAudioElement(audioRef.current);

    return () => {
      registerAudioElement(null);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !currentTrack) {
      return;
    }

    audio.src = currentTrack.track_file;
    audio.loop = isRepeat;

    if (isPlaying) {
      void audio.play().catch(() => {});
    }
  }, [currentTrack]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.loop = isRepeat;
    }
  }, [isRepeat]);

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !currentTrack) {
      return;
    }

    if (isPlaying) {
      void audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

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

  const handlePrev = () => {
    dispatch(prevTrack());
  };

  const handleNext = () => {
    dispatch(nextTrack());
  };

  const handleEnded = () => {
    if (isRepeat) {
      return;
    }

    dispatch(nextTrack());
  };

  const handleTimeUpdate = (event: React.SyntheticEvent<HTMLAudioElement>) => {
    dispatch(setCurrentTime(event.currentTarget.currentTime));
  };

  const handleLoadedMetadata = (
    event: React.SyntheticEvent<HTMLAudioElement>,
  ) => {
    dispatch(setDuration(event.currentTarget.duration));
  };

  const handleSeek = (event: ChangeEvent<HTMLInputElement>) => {
    const time = Number(event.target.value);

    if (audioRef.current) {
      audioRef.current.currentTime = time;
    }

    dispatch(setCurrentTime(time));
  };

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    dispatch(setVolume(Number(event.target.value)));
  };

  return (
    <div className={styles.bar}>
      <audio
        ref={audioRef}
        className={styles.audio}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
      />
      <div className={styles.barContent}>
        <div className={styles.barPlayerProgress}>
          <ProgressBar
            max={duration}
            value={currentTime}
            step={0.01}
            onChange={handleSeek}
          />
          <div className={styles.barTime}>
            <span className={styles.barTimeText}>
              {formatTime(currentTime)}
            </span>
            <span className={styles.barTimeText}>{formatTime(duration)}</span>
          </div>
        </div>
        <div className={styles.barPlayerBlock}>
          <div className={styles.barPlayer}>
            <div className={styles.playerControls}>
              <div
                className={classNames(styles.playerBtnPrev, 'btn')}
                onClick={handlePrev}
              >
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
              <div
                className={classNames(styles.playerBtnNext, 'btn')}
                onClick={handleNext}
              >
                <svg className={styles.playerBtnNextSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-next" />
                </svg>
              </div>
              <div
                className={classNames(styles.playerBtnRepeat, 'btnIcon', {
                  [styles.playerBtnActive]: isRepeat,
                })}
                onClick={() => dispatch(toggleRepeat())}
              >
                <svg className={styles.playerBtnRepeatSvg}>
                  <use xlinkHref="/img/icon/sprite.svg#icon-repeat" />
                </svg>
              </div>
              <div
                className={classNames(styles.playerBtnShuffle, 'btnIcon', {
                  [styles.playerBtnActive]: isShuffle,
                })}
                onClick={() => dispatch(toggleShuffle())}
              >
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
                    {currentTrack?.name ?? ''}
                  </Link>
                </div>
                <div className={styles.trackPlayAlbum}>
                  <Link className={styles.trackPlayAlbumLink} href="#">
                    {currentTrack?.author ?? ''}
                  </Link>
                </div>
              </div>

              <div className={styles.trackPlayLikeDis}>
                <LikeButton
                  track={currentTrack}
                  className={styles.trackPlayLike}
                  svgClassName={styles.trackPlayLikeSvg}
                  showCount={false}
                />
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
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={handleVolumeChange}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
