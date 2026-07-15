import {
  defaultTrackFilters,
  filterTracks,
  getTrackReleaseYear,
  getUniqueAuthors,
  getUniqueGenres,
  getUniqueYears,
} from '@/utils/filterTracks';
import { mockTracks } from '@/test-utils/mockTracks';

describe('filterTracks utils', () => {
  describe('getTrackReleaseYear', () => {
    it('возвращает год из даты релиза', () => {
      expect(getTrackReleaseYear('2020-01-01')).toBe(2020);
    });

    it('возвращает null для невалидной даты', () => {
      expect(getTrackReleaseYear(' ')).toBeNull();
    });
  });

  describe('getUniqueAuthors', () => {
    it('возвращает уникальных исполнителей', () => {
      expect(getUniqueAuthors(mockTracks)).toEqual(['Artist A', 'Artist B']);
    });
  });

  describe('getUniqueGenres', () => {
    it('возвращает уникальные жанры', () => {
      expect(getUniqueGenres(mockTracks)).toEqual(['Jazz', 'Pop', 'Rock']);
    });
  });

  describe('getUniqueYears', () => {
    it('возвращает уникальные годы', () => {
      expect(getUniqueYears(mockTracks)).toEqual([2019, 2020, 2021]);
    });
  });

  describe('filterTracks', () => {
    it('фильтрует треки по поисковому запросу', () => {
      const result = filterTracks(mockTracks, {
        ...defaultTrackFilters,
        search: 'beta',
      });

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Beta');
    });

    it('фильтрует треки по исполнителю', () => {
      const result = filterTracks(mockTracks, {
        ...defaultTrackFilters,
        author: 'Artist A',
      });

      expect(result).toHaveLength(2);
      expect(result.every((track) => track.author === 'Artist A')).toBe(true);
    });

    it('фильтрует треки по жанру', () => {
      const result = filterTracks(mockTracks, {
        ...defaultTrackFilters,
        genre: 'Jazz',
      });

      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('Gamma');
    });

    it('комбинирует поиск, автора и жанр', () => {
      const result = filterTracks(mockTracks, {
        ...defaultTrackFilters,
        search: 'a',
        author: 'Artist A',
        genre: 'Pop',
      });

      expect(result.map((track) => track.name)).toEqual(['Gamma']);
    });
  });
});
