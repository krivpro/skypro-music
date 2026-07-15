import { Track } from '@/types/Track.types';

export const updateTrackLikeState = (
  track: Track,
  userId: number,
  isLiked: boolean,
): Track => {
  const staredUser = track.staredUser ?? [];
  const alreadyLiked = staredUser.includes(userId);

  if (isLiked && !alreadyLiked) {
    return {
      ...track,
      staredUser: [...staredUser, userId],
    };
  }

  if (!isLiked && alreadyLiked) {
    return {
      ...track,
      staredUser: staredUser.filter((id) => id !== userId),
    };
  }

  return track;
};

export const isTrackLikedByUser = (
  track: Track | null | undefined,
  userId: number | null,
  favoriteTracks: Track[],
): boolean => {
  if (!track || userId === null) {
    return false;
  }

  if (favoriteTracks.some((item) => Number(item._id) === Number(track._id))) {
    return true;
  }

  return track.staredUser?.includes(userId) ?? false;
};
