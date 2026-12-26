import type { UserRole } from '@/types/enums.ts';
import type { Optional } from '@/types/optional.ts';

export interface User {
  id: number;
  email: string;
  passwordHash: string;
  role: UserRole;
  createdAt: string;
}

export interface AuthUser {
  id: number;
  email: string;
  createdAt: string;
  role: UserRole;
}

export type AuthUserSummary = Optional<Omit<AuthUser, 'createdAt'>>;
