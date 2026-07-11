import { API_BASE_URL } from '@/lib/constants';
import { AuthResponse } from '@/types/Api.types';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';
import { ApiError } from './fetchApi';

type LoginPayload = {
  email: string;
  password: string;
};

type SignupPayload = {
  email: string;
  username: string;
  password: string;
  password_repeat: string;
};

type RefreshPayload = {
  refresh: string;
};

const isAuthResponse = (data: unknown): data is AuthResponse => {
  return (
    typeof data === 'object' &&
    data !== null &&
    'access' in data &&
    'refresh' in data &&
    typeof (data as AuthResponse).access === 'string' &&
    typeof (data as AuthResponse).refresh === 'string'
  );
};

async function fetchAuthRequest<T>(
  endpoint: string,
  body: unknown,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  });

  let json: unknown;

  try {
    json = await response.json();
  } catch {
    throw new ApiError('Не удалось обработать ответ сервера');
  }

  if (!response.ok) {
    throw new ApiError(getApiErrorMessage(json));
  }

  return json as T;
}

export function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  return fetchAuthRequest<AuthResponse>('/user/token/', payload).then(
    (json) => {
      if (!isAuthResponse(json)) {
        throw new ApiError('Неверный формат ответа сервера');
      }

      return json;
    },
  );
}

export function signupUser(payload: SignupPayload): Promise<void> {
  return fetchAuthRequest<{ success?: boolean; message?: string }>(
    '/user/signup/',
    payload,
  ).then((json) => {
    if (json.success === false) {
      throw new ApiError(
        typeof json.message === 'string'
          ? json.message
          : 'Ошибка регистрации',
      );
    }
  });
}

export function refreshToken(refresh: string): Promise<AuthResponse> {
  const payload: RefreshPayload = { refresh };

  return fetchAuthRequest<{ access?: string; refresh?: string }>(
    '/user/token/refresh/',
    payload,
  ).then((json) => {
    if (typeof json.access !== 'string') {
      throw new ApiError('Неверный формат ответа сервера');
    }

    return {
      access: json.access,
      refresh: typeof json.refresh === 'string' ? json.refresh : refresh,
    };
  });
}
