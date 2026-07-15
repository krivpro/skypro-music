import { Track } from '@/types/Track.types';

export type TrackFiltersState = {
  search: string;
  author: string | null;
  genre: string | null;
  year: number | null;
};

export const defaultTrackFilters: TrackFiltersState = {
  search: '',
  author: null,
  genre: null,
  year: null,
};

export const getTrackReleaseYear = (releaseDate: string): number | null => {
  const year = new Date(releaseDate).getFullYear();

  return Number.isNaN(year) ? null : year;
};

export const getUniqueAuthors = (tracks: Track[]): string[] => {
  return [
    ...new Set(
      tracks
        .map((track) => track.author?.trim())
        .filter((author): author is string => Boolean(author)),
    ),
  ].sort((a, b) => a.localeCompare(b, 'ru'));
};

export const getUniqueYears = (tracks: Track[]): number[] => {
  const years = tracks
    .map((track) => getTrackReleaseYear(track.release_date))
    .filter((year): year is number => year !== null);

  return [...new Set(years)].sort((a, b) => a - b);
};

export const getUniqueGenres = (tracks: Track[]): string[] => {
  const genres = tracks.flatMap((track) => track.genre ?? []);

  return [
    ...new Set(
      genres.filter((genre): genre is string => Boolean(genre?.trim())),
    ),
  ].sort((a, b) => a.localeCompare(b, 'ru'));
};

const matchesSearch = (track: Track, search: string): boolean => {
  const query = search.trim().toLowerCase();

  if (!query) {
    return true;
  }

  return [track.name, track.author, track.album].some((value) =>
    value.toLowerCase().includes(query),
  );
};

export const filterTracks = (
  tracks: Track[],
  filters: TrackFiltersState,
): Track[] => {
  return tracks.filter((track) => {
    if (!matchesSearch(track, filters.search)) {
      return false;
    }

    if (filters.author && track.author !== filters.author) {
      return false;
    }

    if (filters.genre && !track.genre?.includes(filters.genre)) {
      return false;
    }

    if (filters.year !== null) {
      const trackYear = getTrackReleaseYear(track.release_date);

      if (trackYear !== filters.year) {
        return false;
      }
    }

    return true;
  });
};
