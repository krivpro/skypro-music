import { Selection } from '@/types/Selection.types';
import { fetchApi } from './fetchApi';

export function getAllSelections(): Promise<Selection[]> {
  return fetchApi<Selection[]>('/catalog/selection/all/', {
    cache: 'no-store',
  });
}

export function getSelectionById(id: number): Promise<Selection> {
  return fetchApi<Selection>(`/catalog/selection/${id}/`, {
    cache: 'no-store',
  });
}
