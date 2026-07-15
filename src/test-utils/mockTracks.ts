import { Track } from '@/types/Track.types';

export const createMockTrack = (overrides: Partial<Track> = {}): Track => ({
  _id: 1,
  name: 'Test Track',
  author: 'Test Author',
  release_date: '2020-01-01',
  genre: ['Pop'],
  duration_in_seconds: 180,
  album: 'Test Album',
  logo: null,
  track_file: 'https://example.com/track.mp3',
  staredUser: [],
  ...overrides,
});

export const mockTracks: Track[] = [
  createMockTrack({
    _id: 1,
    name: 'Alpha',
    author: 'Artist A',
    genre: ['Rock'],
    release_date: '2019-05-10',
    duration_in_seconds: 200,
  }),
  createMockTrack({
    _id: 2,
    name: 'Beta',
    author: 'Artist B',
    genre: ['Pop'],
    release_date: '2021-08-15',
    duration_in_seconds: 150,
  }),
  createMockTrack({
    _id: 3,
    name: 'Gamma',
    author: 'Artist A',
    genre: ['Jazz', 'Pop'],
    release_date: '2020-03-20',
    duration_in_seconds: 240,
  }),
];
