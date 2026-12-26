import type { AuthUser } from '@/entities/user.ts';

export interface LoginResponse {
  accessToken: string;
  user: AuthUser;
}
