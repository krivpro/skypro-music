import {
  dedupeTracksById,
  getTrackKey,
  isSameTrackId,
  normalizeTrackId,
} from '@/utils/dedupeTracks';
import { createMockTrack } from '@/test-utils/mockTracks';

describe('dedupeTracks', () => {
  it('нормализует id трека', () => {
    expect(normalizeTrackId(10)).toBe('10');
    expect(normalizeTrackId('10')).toBe('10');
    expect(normalizeTrackId(undefined)).toBeNull();
  });

  it('удаляет дубликаты по id', () => {
    const tracks = [
      createMockTrack({ _id: 1, name: 'First' }),
      createMockTrack({ _id: 1, name: 'Duplicate' }),
      createMockTrack({ _id: 2, name: 'Second' }),
    ];

    expect(dedupeTracksById(tracks)).toHaveLength(2);
  });

  it('сравнивает id треков независимо от типа', () => {
    expect(isSameTrackId(5, '5')).toBe(true);
    expect(isSameTrackId(5, 6)).toBe(false);
  });

  it('возвращает стабильный ключ трека', () => {
    const track = createMockTrack({ _id: 7 });

    expect(getTrackKey(track, 0)).toBe('7');
  });
});
