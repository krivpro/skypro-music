import { FilterName } from './types';

export const FILTER_LABELS: Record<FilterName, string> = {
  author: 'исполнителю',
  year: 'году выпуска',
  genre: 'жанру',
};

export const FILTER_NAMES = Object.keys(FILTER_LABELS) as FilterName[];
