import { API_BASE_URL } from '@/lib/constants';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';
import { ApiError } from './fetchApi';
import { extractApiData, readResponseJson } from './parseApiResponse';

export class AuthError extends ApiError {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'AuthError';
    this.status = status;
  }
}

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

  const json = await readResponseJson(response);

  if (response.status === 401) {
    throw new AuthError(getApiErrorMessage(json), 401);
  }

  if (!response.ok) {
    throw new ApiError(getApiErrorMessage(json));
  }

  return extractApiData<T>(json);
}
