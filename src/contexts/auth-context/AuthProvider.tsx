import { useLogin } from '@/hooks/auth/useLogin.ts';
import { useUser } from '@/hooks/entities/user/useUser.ts';
import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import { useState, type ReactNode } from 'react';
import { AuthContext } from './AuthContext.tsx';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('token'),
  );

  const [userEmail, setUserEmail] = useState<string | undefined>(undefined);

  const { mutate } = useLogin();

  const { data: user } = useUser(userEmail);

  const login = (data: RegisterLoginDto) => {
    mutate(data, {
      onSuccess: (response) => {
        setToken(response.accessToken);
        setUserEmail(response.user.email);
        localStorage.setItem('token', response.accessToken);
      },
    });
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
  };

  const value = {
    userId: user?.id,
    token,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
