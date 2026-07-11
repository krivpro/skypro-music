import { AuthResponse } from '@/types/Api.types';
import { fetchApi } from './fetchApi';

type LoginPayload = {
  email: string;
  password: string;
};

type SignupPayload = {
  email: string;
  password: string;
  password_repeat: string;
};

export function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  return fetchApi<AuthResponse>('/user/login/', {
    method: 'POST',
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
}

export function signupUser(payload: SignupPayload): Promise<AuthResponse> {
  return fetchApi<AuthResponse>('/user/signup/', {
    method: 'POST',
    body: JSON.stringify(payload),
    cache: 'no-store',
  });
}
