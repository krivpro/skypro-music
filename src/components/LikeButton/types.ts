import { Track } from '@/types/Track.types';

export type LikeButtonProps = {
  track: Track | null;
  className?: string;
  svgClassName?: string;
  showCount?: boolean;
};
