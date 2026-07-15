import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AuthResponse } from '@/types/Api.types';

type AuthState = {
  access: string;
  refresh: string;
  isAuth: boolean;
  isInitialized: boolean;
};

const initialState: AuthState = {
  access: '',
  refresh: '',
  isAuth: false,
  isInitialized: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<AuthResponse>) => {
      state.access = action.payload.access;
      state.refresh = action.payload.refresh;
      state.isAuth = true;
    },
    logout: (state) => {
      state.access = '';
      state.refresh = '';
      state.isAuth = false;
    },
    initAuthFromStorage: (
      state,
      action: PayloadAction<AuthResponse | null>,
    ) => {
      if (action.payload) {
        state.access = action.payload.access;
        state.refresh = action.payload.refresh;
        state.isAuth = true;
      }

      state.isInitialized = true;
    },
  },
});

export const { setTokens, logout, initAuthFromStorage } = authSlice.actions;
export const authSliceReducer = authSlice.reducer;
