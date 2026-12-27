import type { AuthUserSummary } from '@/entities/user.ts';
import { useForgotPassword } from '@/hooks/auth/useForgotPassword.ts';
import { useLogin } from '@/hooks/auth/useLogin.ts';
import { useRegister } from '@/hooks/auth/useRegister.ts';
import type { RegisterLoginDto } from '@/services/dto/auth/login-register.dto.ts';
import { useState, type ReactNode } from 'react';
import { AuthContext } from './AuthContext.tsx';

const AUTH_USER_EMAIL_KEY = 'authUserEmail';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem('token'),
  );

  const [user, setUser] = useState<AuthUserSummary>(() => ({
    id: undefined,
    email: localStorage.getItem(AUTH_USER_EMAIL_KEY) ?? undefined,
    role: undefined,
  }));

  const { mutateAsync: loginMutate, isPending: isLoginLoading } = useLogin();

  const { mutate: registerMutate, isPending: isRegisterLoading } =
    useRegister();

  const { mutate: forgotPasswordMutate, isPending: isForgotPasswordLoading } =
    useForgotPassword();

  const register = (data: RegisterLoginDto) => {
    registerMutate(data);
  };

  const login = async (data: RegisterLoginDto) => {
    const response = await loginMutate(data);
    setToken(response.accessToken);
    setUser({
      id: response.user.id,
      email: response.user.email,
      role: response.user.role,
    });
    localStorage.setItem('token', response.accessToken);
    localStorage.setItem(AUTH_USER_EMAIL_KEY, response.user.email);
  };

  const logout = () => {
    setToken(null);
    setUser({ id: undefined, email: undefined, role: undefined });
    localStorage.removeItem('token');
    localStorage.removeItem('careerId');
    localStorage.removeItem(AUTH_USER_EMAIL_KEY);
  };

  const forgotPassword = (email: string) => {
    forgotPasswordMutate(email);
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
