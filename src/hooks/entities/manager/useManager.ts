import { ManagersService } from '@/services/entities/managers.service.ts';
import { useQuery } from '@tanstack/react-query';
import { managerKeys } from './manager-keys.ts';

export const useManager = (managerId: number) => {
  const allManagersQuery = useQuery({
    queryKey: managerKeys.all,
    queryFn: ManagersService.getManagers,
  });

  const managerQuery = useQuery({
    queryKey: managerKeys.detail(managerId),
    queryFn: () => ManagersService.getManagerById(managerId),
  });

  return {
    allManagers: allManagersQuery.data,
    manager: managerQuery.data,
    isLoading: allManagersQuery.isLoading || managerQuery.isLoading,
  };
};
