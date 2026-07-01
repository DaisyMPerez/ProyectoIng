import { apiClient } from './api';
import type { 
  LoginCredentials,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  ApiErrorResponse 
} from '../types/auth';

export const authService = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    const response = await apiClient.post<RegisterResponse>('/auth/register', data);
    return response.data;
  },

  parseResponse(error: unknown): ApiErrorResponse {
    if (
      error &&
      typeof error === 'object' &&
      'response' in error
    ) {
      const axiosError = error as { response?: { data?: unknown } };
      if (axiosError.response?.data) {
        const data = axiosError.response.data as Record<string, unknown>;
        return {
          message: (data.message as string) || 'An error occurred',
          errors: data.errors as Record<string, string> | undefined,
        };
      }
    }

    if (error instanceof Error) {
      return { message: error.message };
    }

    return { message: 'An unexpected error occurred' };
  }

};
