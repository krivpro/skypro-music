import { fireEvent, screen } from '@testing-library/react';
import Centerblock from '@/components/Centerblock/Centerblock';
import { mockTracks } from '@/test-utils/mockTracks';
import { renderWithProviders } from '@/test-utils/renderWithProviders';

jest.mock('@/components/Track/Track', () => ({
  __esModule: true,
  default: (props: { name: string }) => (
    <div data-testid="track-item">{props.name}</div>
  ),
}));

describe('Centerblock', () => {
  it('рендерит все треки', () => {
    renderWithProviders(<Centerblock tracks={mockTracks} />);

    expect(screen.getAllByTestId('track-item')).toHaveLength(3);
  });

  it('фильтрует треки по поиску', () => {
    renderWithProviders(<Centerblock tracks={mockTracks} />);

    fireEvent.change(screen.getByPlaceholderText('Поиск'), {
      target: { value: 'Beta' },
    });

    expect(screen.getAllByTestId('track-item')).toHaveLength(1);
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('фильтрует треки по исполнителю', () => {
    renderWithProviders(<Centerblock tracks={mockTracks} />);

    fireEvent.click(screen.getByText('исполнителю'));
    fireEvent.click(screen.getByText('Artist B'));

    expect(screen.getAllByTestId('track-item')).toHaveLength(1);
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('фильтрует треки по жанру', () => {
    renderWithProviders(<Centerblock tracks={mockTracks} />);

    fireEvent.click(screen.getByText('жанру'));
    fireEvent.click(screen.getByText('Rock'));

    expect(screen.getAllByTestId('track-item')).toHaveLength(1);
    expect(screen.getByText('Alpha')).toBeInTheDocument();
  });
});
