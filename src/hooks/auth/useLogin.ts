import { AuthService } from '@/services/entities/auth.service.ts';
import { useMutation } from '@tanstack/react-query';

export const useLogin = () => {
  return useMutation({
    mutationFn: AuthService.login,
  });
};
