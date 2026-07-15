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

export type LoginPayload = {
  email: string;
  password: string;
};

export type SignupPayload = {
  email: string;
  username: string;
  password: string;
  password_repeat: string;
};

export type RefreshPayload = {
  refresh: string;
};
