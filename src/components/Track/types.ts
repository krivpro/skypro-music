import { Track } from '@/types/Track.types';

export type TrackProps = Track & {
  playlist: Track[];
};
