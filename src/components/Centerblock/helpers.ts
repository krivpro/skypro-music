import { TrackFiltersState } from '@/utils/filterTracks';
import { FilterName } from './types';

export const getFilterItems = (
  filterName: FilterName,
  uniqueAuthors: string[],
  uniqueYears: number[],
  uniqueGenres: string[],
): (string | number)[] => {
  switch (filterName) {
    case 'author':
      return uniqueAuthors;
    case 'year':
      return uniqueYears;
    case 'genre':
      return uniqueGenres;
  }
};

export const isFilterButtonActive = (
  filterName: FilterName,
  activeFilter: FilterName | null,
  filters: TrackFiltersState,
): boolean => {
  if (activeFilter === filterName) {
    return true;
  }

  switch (filterName) {
    case 'author':
      return filters.author !== null;
    case 'year':
      return filters.year !== null;
    case 'genre':
      return filters.genre !== null;
  }
};

export const isFilterItemActive = (
  filterName: FilterName,
  item: string | number,
  filters: TrackFiltersState,
): boolean => {
  switch (filterName) {
    case 'author':
      return filters.author === item;
    case 'year':
      return filters.year === item;
    case 'genre':
      return filters.genre === item;
  }
};
