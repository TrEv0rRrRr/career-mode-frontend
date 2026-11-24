import { ManagersService } from '@/services/entities/managers.service.ts';
import { useQuery } from '@tanstack/react-query';
import { managerKeys } from './manager-keys.ts';

export const useManagers = () => {
  return useQuery({
    queryKey: managerKeys.all,
    queryFn: ManagersService.getManagers,
  });
};
