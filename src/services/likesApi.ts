import { Track } from '@/types/Track.types';
import { getUserIdFromToken } from '@/utils/getUsernameFromToken';
import { getAllTracks } from './tracksApi';
import { fetchWithAuth } from './fetchWithAuth';

export function addLike(accessToken: string, trackId: number): Promise<void> {
  return fetchWithAuth<string>(
    `/catalog/track/${trackId}/favorite/`,
    accessToken,
    {
      method: 'POST',
    },
  ).then(() => undefined);
}

export function removeLike(
  accessToken: string,
  trackId: number,
): Promise<void> {
  return fetchWithAuth<string>(
    `/catalog/track/${trackId}/favorite/`,
    accessToken,
    {
      method: 'DELETE',
    },
  ).then(() => undefined);
}

export async function getFavoriteTracks(accessToken: string): Promise<Track[]> {
  const userId = getUserIdFromToken(accessToken);

  if (userId === null) {
    return [];
  }

  try {
    const favorites = await fetchWithAuth<Track[]>(
      '/catalog/track/favorite/',
      accessToken,
    );

    if (Array.isArray(favorites)) {
      return favorites;
    }
  } catch {
    // Эндпоинт избранного может падать — используем fallback ниже.
  }

  const allTracks = await getAllTracks();

  return allTracks.filter((track) => track.staredUser?.includes(userId));
}
