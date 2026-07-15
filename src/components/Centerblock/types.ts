import { Track } from '@/types/Track.types';

export type FilterName = 'author' | 'year' | 'genre';

export type CenterblockProps = {
  tracks: Track[];
  title?: string;
};
