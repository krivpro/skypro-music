import { API_ERROR_MESSAGES } from '@/lib/errorMessages';
import { ApiErrorResponse } from '@/types/Api.types';

const isApiErrorResponse = (data: unknown): data is ApiErrorResponse => {
  return typeof data === 'object' && data !== null;
};

const getNestedErrors = (data: ApiErrorResponse): string | null => {
  const nestedData = data.data;

  if (
    typeof nestedData !== 'object' ||
    nestedData === null ||
    !('errors' in nestedData)
  ) {
    return null;
  }

  const errors = nestedData.errors;

  if (typeof errors !== 'object' || errors === null) {
    return null;
  }

  for (const value of Object.values(errors)) {
    if (Array.isArray(value) && typeof value[0] === 'string') {
      return value[0];
    }
  }

  return null;
};

export const getApiErrorMessage = (data: unknown): string => {
  if (!isApiErrorResponse(data)) {
    return API_ERROR_MESSAGES.REQUEST_FAILED;
  }

  const nestedError = getNestedErrors(data);

  if (nestedError) {
    return nestedError;
  }

  const fields = ['message', 'email', 'password', 'username', 'detail'] as const;

  for (const field of fields) {
    const value = data[field];

    if (Array.isArray(value) && typeof value[0] === 'string') {
      return value[0];
    }

    if (typeof value === 'string') {
      return value;
    }
  }

  for (const value of Object.values(data)) {
    if (Array.isArray(value) && typeof value[0] === 'string') {
      return value[0];
    }
  }

  return API_ERROR_MESSAGES.REQUEST_FAILED;
};
