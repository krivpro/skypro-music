import { ApiErrorResponse } from '@/types/Api.types';

const isApiErrorResponse = (data: unknown): data is ApiErrorResponse => {
  return typeof data === 'object' && data !== null;
};

export const getApiErrorMessage = (data: unknown): string => {
  if (!isApiErrorResponse(data)) {
    return 'Произошла ошибка при выполнении запроса';
  }

  const fields = ['message', 'email', 'password', 'detail'] as const;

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

  return 'Произошла ошибка при выполнении запроса';
};
