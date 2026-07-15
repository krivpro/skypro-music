import { AuthResponse } from '@/types/Api.types';
import { AUTH_REFRESH_KEY, AUTH_TOKEN_KEY } from './constants';

export const getStoredTokens = (): AuthResponse | null => {
  const access = localStorage.getItem(AUTH_TOKEN_KEY);
  const refresh = localStorage.getItem(AUTH_REFRESH_KEY);

  if (!access || !refresh) {
    return null;
  }

  return { access, refresh };
};

export const saveTokens = (tokens: AuthResponse): void => {
  localStorage.setItem(AUTH_TOKEN_KEY, tokens.access);
  localStorage.setItem(AUTH_REFRESH_KEY, tokens.refresh);
};

export const clearTokens = (): void => {
  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_REFRESH_KEY);
};
