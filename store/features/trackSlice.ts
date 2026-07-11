import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Track } from '@/types/Track.types';

type TrackState = {
  currentTrack: Track | null;
  isPlaying: boolean;
};

const initialState: TrackState = {
  currentTrack: null,
  isPlaying: false,
};

const trackSlice = createSlice({
  name: 'tracks',
  initialState,
  reducers: {
    setCurrentTrack: (state, action: PayloadAction<Track>) => {
      state.currentTrack = action.payload;
      state.isPlaying = true;
    },
    setIsPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },
    togglePlay: (state) => {
      if (state.currentTrack) {
        state.isPlaying = !state.isPlaying;
      }
    },
  },
});

export const { setCurrentTrack, setIsPlaying, togglePlay } = trackSlice.actions;
export const trackSliceReducer = trackSlice.reducer;
