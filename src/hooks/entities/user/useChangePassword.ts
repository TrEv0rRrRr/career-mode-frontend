import { UsersService } from '@/services/entities/users.service.ts';
import { useMutation } from '@tanstack/react-query';

export const useChangePassword = () => {
  return useMutation({
    mutationFn: UsersService.changePassword,
  });
};
