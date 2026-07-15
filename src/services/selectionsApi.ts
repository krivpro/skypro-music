import { Selection } from '@/types/Selection.types';
import { fetchApi } from './fetchApi';

export function getSelectionById(id: number): Promise<Selection> {
  return fetchApi<Selection>(`/catalog/selection/${id}/`, {
    cache: 'no-store',
  });
}
