export type ApiResponse<T> = {
  success: boolean;
  data: T;
};

export type ApiErrorResponse = {
  message?: string[];
  email?: string[];
  password?: string[];
  detail?: string;
  [key: string]: unknown;
};

export type AuthResponse = {
  access: string;
  refresh: string;
};
