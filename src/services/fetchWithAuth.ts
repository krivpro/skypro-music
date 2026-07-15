import { API_BASE_URL } from '@/lib/constants';
import { ApiResponse } from '@/types/Api.types';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';
import { ApiError } from './fetchApi';

export class AuthError extends ApiError {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
  }
}

const isApiResponse = <T>(data: unknown): data is ApiResponse<T> => {
  return (
    typeof data === 'object' &&
    data !== null &&
    'success' in data &&
    'data' in data
  );
};

export async function fetchWithAuth<T>(
  endpoint: string,
  accessToken: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
      ...options?.headers,
    },
    cache: 'no-store',
  });

  let json: unknown;

  try {
    json = await response.json();
  } catch {
    throw new ApiError('Не удалось обработать ответ сервера');
  }

  if (response.status === 401) {
    throw new AuthError(getApiErrorMessage(json), 401);
  }

  if (!response.ok) {
    throw new ApiError(getApiErrorMessage(json));
  }

  if (isApiResponse<T>(json)) {
    if (!json.success) {
      throw new ApiError(getApiErrorMessage(json));
    }

    return json.data;
  }

  throw new ApiError(getApiErrorMessage(json));
}
