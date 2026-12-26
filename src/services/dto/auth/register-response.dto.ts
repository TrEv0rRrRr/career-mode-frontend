import type { UserRole } from '@/types/enums.ts';

export interface RegisterResponse {
  email: string;
  createdAt: string;
  role: UserRole;
}
