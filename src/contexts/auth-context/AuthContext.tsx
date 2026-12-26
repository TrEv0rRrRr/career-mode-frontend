import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import { createContext } from 'react';

export type AuthContextProps = {
  userId: number | undefined;
  token: string | null;
  register: (data: RegisterLoginDto) => void;
  login: (data: RegisterLoginDto) => void;
  forgotPassword: (email: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextProps | undefined>(
  undefined,
);
