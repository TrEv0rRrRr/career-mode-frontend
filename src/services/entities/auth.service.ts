import type { User } from '@/entities/user.ts';
import { api } from '../api.ts';
import type { RegisterLoginDto } from '../dto/auth/register-login.dto.ts';
import type { ResetPasswordDto } from '../dto/auth/reset-password.dto.ts';

export class AuthService {
  static async register(body: RegisterLoginDto) {
    const { data } = await api.post<User>('/auth/register', body);

    return data;
  }

  static async login(body: RegisterLoginDto) {
    const { data } = await api.post<User>('/auth/login', body);

    return data;
  }

  static async forgotPassword(email: string) {
    const { data } = await api.post<User>(`/auth/forgot-password/${email}`);

    return data;
  }

  static async resetPassword(body: ResetPasswordDto) {
    const { data } = await api.post<User>('/auth/reset-password', body);

    return data;
  }
}
