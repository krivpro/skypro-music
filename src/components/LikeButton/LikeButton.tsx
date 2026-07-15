'use client';

import classNames from 'classnames';
import { MouseEvent } from 'react';
import { useLikeTrack } from '@/hooks/useLikeTrack';
import { LIKE_ACTIVE_COLOR, LIKE_INACTIVE_COLOR } from './constants';
import { LikeButtonProps } from './types';
import styles from './LikeButton.module.css';

export default function LikeButton({
  track,
  className,
  svgClassName,
  showCount = true,
}: LikeButtonProps) {
  const { toggleLike, isLiked, isLoading, likesCount, errorMessage } =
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
          [styles.likeButtonActive]: isLiked,
          [styles.likeButtonLoading]: isLoading,
        })}
        onClick={handleClick}
        aria-label={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
      >
        <svg
          className={classNames(styles.likeSvg, svgClassName, {
            [styles.likeSvgActive]: isLiked,
          })}
          style={
            isLiked
              ? { fill: LIKE_ACTIVE_COLOR, stroke: LIKE_ACTIVE_COLOR }
              : { fill: 'transparent', stroke: LIKE_INACTIVE_COLOR }
          }
        >
          <use xlinkHref="/img/icon/sprite.svg#icon-like" />
        </svg>
        {showCount && (
          <span className={styles.likeCount}>{likesCount}</span>
        )}
      </button>
      {errorMessage && (
        <span className={styles.likeError}>{errorMessage}</span>
      )}
    </div>
  );
}
