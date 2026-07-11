import { fireEvent, screen } from '@testing-library/react';
import LikeButton from '@/components/LikeButton/LikeButton';
import { createMockToken } from '@/test-utils/createMockToken';
import { createMockTrack } from '@/test-utils/mockTracks';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

describe('LikeButton', () => {
  const track = createMockTrack({ _id: 1, staredUser: [42] });
  const accessToken = createMockToken({
    id: '42',
    username: 'user@test.com',
    email: 'user@test.com',
  });

  it('отображает активное состояние для лайкнутого трека', () => {
    renderWithProviders(<LikeButton track={track} showCount={false} />, {
      preloadedState: {
        auth: {
          access: accessToken,
          refresh: 'refresh',
          isAuth: true,
          isInitialized: true,
        },
        tracks: {
          favoriteTracks: [track],
          playlist: [track],
          currentTrack: null,
          currentTrackIndex: -1,
          isPlaying: false,
          isShuffle: false,
          isRepeat: false,
          volume: 0.5,
          currentTime: 0,
          duration: 0,
        },
      },
    });

    expect(screen.getByLabelText('Убрать лайк')).toBeInTheDocument();
  });

  it('показывает ошибку без авторизации', () => {
    renderWithProviders(<LikeButton track={track} showCount={false} />, {
      preloadedState: {
        auth: {
          access: '',
          refresh: '',
          isAuth: false,
          isInitialized: true,
        },
      },
    });

    fireEvent.click(screen.getByLabelText('Поставить лайк'));

    expect(screen.getByText('Нет авторизации')).toBeInTheDocument();
  });
});
