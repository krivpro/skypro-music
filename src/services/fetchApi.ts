import { API_BASE_URL } from '@/lib/constants';
import { ApiResponse } from '@/types/Api.types';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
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

export async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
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

  if (isApiResponse<T>(json)) {
    if (!json.success) {
      throw new ApiError(getApiErrorMessage(json));
    }

    return json.data;
  }

  throw new ApiError(getApiErrorMessage(json));
}
