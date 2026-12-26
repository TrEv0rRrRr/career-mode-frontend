import type { AuthUserSummary } from '@/entities/user.ts';
import { useForgotPassword } from '@/hooks/auth/useForgotPassword.ts';
import { useLogin } from '@/hooks/auth/useLogin.ts';
import { useRegister } from '@/hooks/auth/useRegister.ts';
import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import type { LoginResponse } from '@/services/dto/auth/login-response.dto.ts';
import { useState, type ReactNode } from 'react';
import { AuthContext } from './AuthContext.tsx';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('token'),
  );

  const [authUser, setAuthUser] = useState<LoginResponse | null>(null);

  const { mutate: loginMutate, isPending: isLoginLoading } = useLogin();

  const { mutate: registerMutate, isPending: isRegisterLoading } =
    useRegister();

  const { mutate: forgotPasswordMutate, isPending: isForgotPasswordLoading } =
    useForgotPassword();

  const register = (data: RegisterLoginDto) => {
    registerMutate(data);
  };

  const login = (data: RegisterLoginDto) => {
    loginMutate(data, {
      onSuccess: (response) => {
        setToken(response.accessToken);
        setAuthUser(response);
        localStorage.setItem('token', response.accessToken);
      },
    });
  };

  const logout = () => {
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('careerId');
  };

  const forgotPassword = (email: string) => {
    forgotPasswordMutate(email);
  };

  const user: AuthUserSummary = {
    id: authUser?.user.id,
    email: authUser?.user.email,
    role: authUser?.user.role,
  };

  const value = {
    user,
    token,
    register,
    login,
    forgotPassword,
    logout,
    isLoading: isLoginLoading || isRegisterLoading || isForgotPasswordLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
