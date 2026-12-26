import type { AuthUserSummary } from '@/entities/user.ts';
import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import { createContext } from 'react';

export type AuthContextProps = {
  user: AuthUserSummary;
  token: string | null;
  isLoading: boolean;
  register: (data: RegisterLoginDto) => void;
  login: (data: RegisterLoginDto) => Promise<void>;
  forgotPassword: (email: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextProps | undefined>(
  undefined,
);
