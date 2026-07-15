import { TrackFiltersState } from '@/utils/filterTracks';
import { FilterName } from './types';

export const getFilterItems = (
  nameFilter: FilterName,
  uniqueAuthors: string[],
  uniqueYears: number[],
  uniqueGenres: string[],
): (string | number)[] => {
  switch (nameFilter) {
    case 'author':
      return uniqueAuthors;
    case 'year':
      return uniqueYears;
    case 'genre':
      return uniqueGenres;
  }
};

export const isFilterButtonActive = (
  nameFilter: FilterName,
  activeFilter: FilterName | null,
  filters: TrackFiltersState,
): boolean => {
  if (activeFilter === nameFilter) {
    return true;
  }

  switch (nameFilter) {
    case 'author':
      return filters.author !== null;
    case 'year':
      return filters.year !== null;
    case 'genre':
      return filters.genre !== null;
  }
};

export const isFilterItemActive = (
  nameFilter: FilterName,
  item: string | number,
  filters: TrackFiltersState,
): boolean => {
  switch (nameFilter) {
    case 'author':
      return filters.author === item;
    case 'year':
      return filters.year === item;
    case 'genre':
      return filters.genre === item;
  }
};
