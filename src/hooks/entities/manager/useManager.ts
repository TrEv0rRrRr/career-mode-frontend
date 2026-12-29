import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { ManagersService } from '@/services/entities/managers.service.ts';
import { useQuery } from '@tanstack/react-query';
import { managerKeys } from './manager-keys.ts';

export const useManager = (
  managerId: number | undefined,
  careerId: number | undefined,
) => {
  const managerQuery = useQuery({
    queryKey: managerKeys.detail(managerId),
    queryFn: () => {
      if (managerId === undefined)
        throw new ValueIsRequiredException('Manager ID');
      return ManagersService.getManagerById(managerId);
    },
    enabled: managerId !== undefined,
  });

  const clubHistoryQuery = useQuery({
    queryKey: managerKeys.clubHistory(managerId, careerId),
    queryFn: () => {
      if (managerId === undefined)
        throw new ValueIsRequiredException('Manager ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return ManagersService.getClubHistory(managerId, careerId);
    },
    enabled: managerId !== undefined && careerId !== undefined,
  });

  const nationalTeamHistoryQuery = useQuery({
    queryKey: managerKeys.nationalTeamHistory(managerId, careerId),
    queryFn: () => {
      if (managerId === undefined)
        throw new ValueIsRequiredException('Manager ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return ManagersService.getNationalTeamHistory(managerId, careerId);
    },
    enabled: managerId !== undefined && careerId !== undefined,
  });

  return {
    manager: {
      data: managerQuery.data,
      isLoading: managerQuery.isLoading,
      isError: managerQuery.isError,
    },
    clubHistory: {
      data: clubHistoryQuery.data,
      isLoading: clubHistoryQuery.isLoading,
      isError: nationalTeamHistoryQuery.isLoading,
    },
    nationalTeamHistory: {
      data: nationalTeamHistoryQuery.data,
      isLoading: clubHistoryQuery.isError,
      isError: nationalTeamHistoryQuery.isError,
    },
  };
};
