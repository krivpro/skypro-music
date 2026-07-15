import { AppDispatch } from '@/store/store';
import { setTokens } from '@/store/features/authSlice';
import { saveTokens } from '@/lib/authStorage';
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
      saveTokens(newTokens);

      return await apiFunction(newTokens.access);
    }

    throw error;
  }
};
