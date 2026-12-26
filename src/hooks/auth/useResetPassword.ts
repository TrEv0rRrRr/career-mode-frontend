import { AuthService } from '@/services/entities/auth.service.ts';
import { useMutation } from '@tanstack/react-query';

export const useResetPassword = () => {
  return useMutation({
    mutationFn: AuthService.resetPassword,
  });
};
