import { API_BASE_URL } from '@/lib/constants';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';
import { extractApiData, readResponseJson } from './parseApiResponse';

export class ApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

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

  const json = await readResponseJson(response);

  if (!response.ok) {
    throw new ApiError(getApiErrorMessage(json));
  }

  return extractApiData<T>(json);
}
