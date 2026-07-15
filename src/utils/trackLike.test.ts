import { createMockTrack } from '@/test-utils/mockTracks';
import {
  isTrackLikedByUser,
  updateTrackLikeState,
} from '@/utils/trackLike';

describe('trackLike utils', () => {
  const track = createMockTrack({ _id: 1, staredUser: [5] });

  it('определяет лайк по staredUser', () => {
    expect(isTrackLikedByUser(track, 5, [])).toBe(true);
    expect(isTrackLikedByUser(track, 7, [])).toBe(false);
  });

  it('добавляет пользователя в staredUser', () => {
    const updated = updateTrackLikeState(track, 7, true);

    expect(updated.staredUser).toEqual([5, 7]);
  });

  it('удаляет пользователя из staredUser', () => {
    const updated = updateTrackLikeState(track, 5, false);

    expect(updated.staredUser).toEqual([]);
  });
});
