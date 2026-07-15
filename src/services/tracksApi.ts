import { Track } from '@/types/Track.types';
import { fetchApi } from './fetchApi';

export function getAllTracks(): Promise<Track[]> {
  return fetchApi<Track[]>('/catalog/track/all/', {
    cache: 'no-store',
  });
}

export function getTrackById(id: number): Promise<Track> {
  return fetchApi<Track>(`/catalog/track/${id}/`, {
    cache: 'no-store',
  });
}
