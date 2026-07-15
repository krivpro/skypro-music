import { Track } from '@/types/Track.types';
import { fetchApi } from './fetchApi';

export function getAllTracks(): Promise<Track[]> {
  return fetchApi<Track[]>('/catalog/track/all/', {
    cache: 'no-store',
  });
}
