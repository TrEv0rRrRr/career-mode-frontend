import { api } from '../api.ts';
import type { RegisterLoginDto } from '../dto/auth/login-register.dto.ts';
import type { LoginResponse } from '../dto/auth/login-response.dto.ts';
import type { RegisterResponse } from '../dto/auth/register-response.dto.ts';
import type { ResetPasswordDto } from '../dto/auth/reset-password.dto.ts';

export class AuthService {
  static async register(body: RegisterLoginDto): Promise<RegisterResponse> {
    const { data } = await api.post<RegisterResponse>('/auth/register', body);

    return data;
  }

  static async login(body: RegisterLoginDto): Promise<LoginResponse> {
    const { data } = await api.post<LoginResponse>('/auth/login', body);

    return data;
  }

  static async forgotPassword(email: string): Promise<void> {
    const { data } = await api.post<void>(`/auth/forgot-password/${email}`);

    return data;
  }

  static async resetPassword(body: ResetPasswordDto): Promise<void> {
    const { data } = await api.post<void>('/auth/reset-password', body);

    return data;
  }
}
