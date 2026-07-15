import { Track } from '@/types/Track.types';

export const normalizeTrackId = (
  id: Track['_id'] | string | undefined,
): string | null => {
  if (id === null || id === undefined) {
    return null;
  }

  const normalized = String(id).trim();

  if (!normalized || normalized === 'NaN') {
    return null;
  }

  return normalized;
};

export const dedupeTracksById = (tracks: Track[]): Track[] => {
  const seen = new Set<string>();

  return tracks.filter((track) => {
    const id =
      normalizeTrackId(track._id) ??
      `${track.name}-${track.author}-${track.album}-${track.duration_in_seconds}`;

    if (seen.has(id)) {
      return false;
    }

    seen.add(id);
    return true;
  });
};

export const getTrackKey = (track: Track, index: number): string => {
  const id = normalizeTrackId(track._id);

  if (id) {
    return id;
  }

  return `track-${index}-${track.name}-${track.author}`;
};

export const isSameTrackId = (
  firstId: Track['_id'] | string | undefined,
  secondId: Track['_id'] | string | undefined,
): boolean => {
  const normalizedFirst = normalizeTrackId(firstId);
  const normalizedSecond = normalizeTrackId(secondId);

  if (!normalizedFirst || !normalizedSecond) {
    return false;
  }

  return normalizedFirst === normalizedSecond;
};
