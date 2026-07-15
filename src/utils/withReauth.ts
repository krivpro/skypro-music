import { AuthResponse } from '@/types/Api.types';
import { AppDispatch } from '@/store/store';
import { setTokens } from '@/store/features/authSlice';
import { AUTH_REFRESH_KEY, AUTH_TOKEN_KEY } from '@/lib/constants';
import { refreshToken } from '@/services/authApi';
import { AuthError } from '@/services/fetchWithAuth';

export const withReauth = async <T>(
  apiFunction: (access: string) => Promise<T>,
  refresh: string,
  dispatch: AppDispatch,
  access: string,
): Promise<T> => {
  try {
    return await apiFunction(access);
  } catch (error) {
    if (error instanceof AuthError && error.status === 401) {
      const newTokens = await refreshToken(refresh);

      dispatch(setTokens(newTokens));
      localStorage.setItem(AUTH_TOKEN_KEY, newTokens.access);
      localStorage.setItem(AUTH_REFRESH_KEY, newTokens.refresh);

      return await apiFunction(newTokens.access);
    }

    throw error;
  }
};
