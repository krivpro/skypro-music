'use client';

import classNames from 'classnames';
import { MouseEvent } from 'react';
import { useLikeTrack } from '@/hooks/useLikeTrack';
import { Track } from '@/types/Track.types';
import styles from './LikeButton.module.css';

type LikeButtonProps = {
  track: Track | null;
  className?: string;
  svgClassName?: string;
  showCount?: boolean;
};

export default function LikeButton({
  track,
  className,
  svgClassName,
  showCount = true,
}: LikeButtonProps) {
  const { toggleLike, isLike, isLoading, likesCount, errorMsg } =
    useLikeTrack(track);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    toggleLike();
  };

  return (
    <div className={styles.likeWrapper}>
      <button
        type="button"
        className={classNames(styles.likeButton, className, {
          [styles.likeButtonActive]: isLike,
          [styles.likeButtonLoading]: isLoading,
        })}
        onClick={handleClick}
        aria-label={isLike ? 'Убрать лайк' : 'Поставить лайк'}
      >
        <svg
          className={classNames(styles.likeSvg, svgClassName, {
            [styles.likeSvgActive]: isLike,
          })}
          style={
            isLike
              ? { fill: '#b672ff', stroke: '#b672ff' }
              : { fill: 'transparent', stroke: '#696969' }
          }
        >
          <use xlinkHref="/img/icon/sprite.svg#icon-like" />
        </svg>
        {showCount && (
          <span className={styles.likeCount}>{likesCount}</span>
        )}
      </button>
      {errorMsg && <span className={styles.likeError}>{errorMsg}</span>}
    </div>
  );
}
