import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Track } from '@/types/Track.types';
import { dedupeTracksById, isSameTrackId } from '@/utils/dedupeTracks';

type TrackState = {
  playlist: Track[];
  favoriteTracks: Track[];
  currentTrack: Track | null;
  currentTrackIndex: number;
  isPlaying: boolean;
  isShuffle: boolean;
  isRepeat: boolean;
  volume: number;
  currentTime: number;
  duration: number;
};

const getNextTrackIndex = (state: TrackState): number => {
  if (state.playlist.length === 0) {
    return -1;
  }

  if (state.isShuffle) {
    if (state.playlist.length === 1) {
      return 0;
    }

    let nextIndex = state.currentTrackIndex;

    while (nextIndex === state.currentTrackIndex) {
      nextIndex = Math.floor(Math.random() * state.playlist.length);
    }

    return nextIndex;
  }

  if (state.currentTrackIndex < 0) {
    return 0;
  }

  return (state.currentTrackIndex + 1) % state.playlist.length;
};

const getPrevTrackIndex = (state: TrackState): number => {
  if (state.playlist.length === 0) {
    return -1;
  }

  if (state.isShuffle) {
    if (state.playlist.length === 1) {
      return 0;
    }

    let prevIndex = state.currentTrackIndex;

    while (prevIndex === state.currentTrackIndex) {
      prevIndex = Math.floor(Math.random() * state.playlist.length);
    }

    return prevIndex;
  }

  if (state.currentTrackIndex < 0) {
    return state.playlist.length - 1;
  }

  return (
    (state.currentTrackIndex - 1 + state.playlist.length) %
    state.playlist.length
  );
};

const setTrackByIndex = (state: TrackState, index: number) => {
  if (index < 0 || index >= state.playlist.length) {
    return;
  }

  state.currentTrackIndex = index;
  state.currentTrack = state.playlist[index];
  state.isPlaying = true;
  state.currentTime = 0;
};

const initialState: TrackState = {
  playlist: [],
  favoriteTracks: [],
  currentTrack: null,
  currentTrackIndex: -1,
  isPlaying: false,
  isShuffle: false,
  isRepeat: false,
  volume: 0.5,
  currentTime: 0,
  duration: 0,
};

const trackSlice = createSlice({
  name: 'tracks',
  initialState,
  reducers: {
    setPlaylist: (state, action: PayloadAction<Track[]>) => {
      state.playlist = action.payload;

      if (
        state.currentTrack &&
        !action.payload.some((track) => track._id === state.currentTrack?._id)
      ) {
        state.currentTrack = null;
        state.currentTrackIndex = -1;
        state.isPlaying = false;
      }
    },
    setCurrentTrack: (
      state,
      action: PayloadAction<{ track: Track; playlist: Track[] }>,
    ) => {
      state.playlist = dedupeTracksById(action.payload.playlist);

      const index = state.playlist.findIndex((track) =>
        isSameTrackId(track._id, action.payload.track._id),
      );

      if (index === -1) {
        return;
      }

      setTrackByIndex(state, index);
    },
    setIsPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },
    togglePlay: (state) => {
      if (state.currentTrack) {
        state.isPlaying = !state.isPlaying;
      }
    },
    nextTrack: (state) => {
      const nextIndex = getNextTrackIndex(state);

      if (nextIndex === -1) {
        return;
      }

      setTrackByIndex(state, nextIndex);
    },
    prevTrack: (state) => {
      const prevIndex = getPrevTrackIndex(state);

      if (prevIndex === -1) {
        return;
      }

      setTrackByIndex(state, prevIndex);
    },
    toggleShuffle: (state) => {
      state.isShuffle = !state.isShuffle;
    },
    toggleRepeat: (state) => {
      state.isRepeat = !state.isRepeat;
    },
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },
    setCurrentTime: (state, action: PayloadAction<number>) => {
      state.currentTime = action.payload;
    },
    setDuration: (state, action: PayloadAction<number>) => {
      state.duration = action.payload;
    },
    setFavoriteTracks: (state, action: PayloadAction<Track[]>) => {
      state.favoriteTracks = dedupeTracksById(action.payload);
    },
    addLikedTrack: (state, action: PayloadAction<Track>) => {
      const existingIndex = state.favoriteTracks.findIndex((track) =>
        isSameTrackId(track._id, action.payload._id),
      );

      if (existingIndex === -1) {
        state.favoriteTracks.push(action.payload);
      } else {
        state.favoriteTracks[existingIndex] = action.payload;
      }

      state.favoriteTracks = dedupeTracksById(state.favoriteTracks);

      state.playlist = state.playlist.map((track) =>
        isSameTrackId(track._id, action.payload._id)
          ? action.payload
          : track,
      );

      if (isSameTrackId(state.currentTrack?._id, action.payload._id)) {
        state.currentTrack = action.payload;
      }
    },
    removeLikedTrack: (state, action: PayloadAction<Track>) => {
      state.favoriteTracks = state.favoriteTracks.filter(
        (track) => !isSameTrackId(track._id, action.payload._id),
      );

      state.playlist = state.playlist.map((track) =>
        isSameTrackId(track._id, action.payload._id)
          ? action.payload
          : track,
      );

      if (isSameTrackId(state.currentTrack?._id, action.payload._id)) {
        state.currentTrack = action.payload;
      }
    },
  },
});

export const {
  setPlaylist,
  setCurrentTrack,
  setIsPlaying,
  togglePlay,
  nextTrack,
  prevTrack,
  toggleShuffle,
  toggleRepeat,
  setVolume,
  setCurrentTime,
  setDuration,
  setFavoriteTracks,
  addLikedTrack,
  removeLikedTrack,
} = trackSlice.actions;

export const trackSliceReducer = trackSlice.reducer;
