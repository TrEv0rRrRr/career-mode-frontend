import { AuthService } from '@/services/entities/auth.service.ts';
import { useMutation } from '@tanstack/react-query';

export const useRegister = () => {
  return useMutation({
    mutationFn: AuthService.register,
  });
};
