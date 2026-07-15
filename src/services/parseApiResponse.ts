import { ApiResponse } from '@/types/Api.types';
import { API_ERROR_MESSAGES } from '@/lib/errorMessages';
import { getApiErrorMessage } from '@/utils/getApiErrorMessage';
import { ApiError } from './fetchApi';

export const isApiResponse = <T>(data: unknown): data is ApiResponse<T> => {
  return (
    typeof data === 'object' &&
    data !== null &&
    'success' in data &&
    'data' in data
  );
};

export const readResponseJson = async (response: Response): Promise<unknown> => {
  try {
    return await response.json();
  } catch {
    throw new ApiError(API_ERROR_MESSAGES.INVALID_JSON);
  }
};

export const extractApiData = <T>(json: unknown): T => {
  if (isApiResponse<T>(json)) {
    if (!json.success) {
      throw new ApiError(getApiErrorMessage(json));
    }

    return json.data;
  }

  throw new ApiError(getApiErrorMessage(json));
};
