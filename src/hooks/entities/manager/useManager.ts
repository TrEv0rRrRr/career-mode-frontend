import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { ManagersService } from '@/services/entities/managers.service.ts';
import { useQuery } from '@tanstack/react-query';
import { managerKeys } from './manager-keys.ts';

export const useManager = (managerId: number | undefined) => {
  return useQuery({
    queryKey: managerKeys.detail(managerId),
    queryFn: () => {
      if (managerId === undefined)
        throw new ValueIsRequiredException('Manager ID');
      return ManagersService.getManagerById(managerId);
    },
    enabled: managerId !== undefined,
  });
};
