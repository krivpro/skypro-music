export type TrackLogo = {
  type: string;
  data: number[];
};

export type Track = {
  _id: number;
  name: string;
  author: string;
  release_date: string;
  genre: string[];
  duration_in_seconds: number;
  album: string;
  logo: string | TrackLogo | null;
  track_file: string;
  staredUser: number[];
};
