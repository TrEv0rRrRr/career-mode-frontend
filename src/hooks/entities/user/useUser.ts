import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { UsersService } from '@/services/entities/users.service.ts';
import { useQuery } from '@tanstack/react-query';
import { userKeys } from './user-keys.ts';

export const useUser = (email: string | undefined) => {
  return useQuery({
    queryKey: userKeys.byEmail(email),
    queryFn: () => {
      if (email === undefined) throw new ValueIsRequiredException('Email');
      return UsersService.getByEmail(email);
    },
    enabled: email !== undefined,
  });
};
