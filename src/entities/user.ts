import type { UserRole } from '@/types/enums.ts';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
}
