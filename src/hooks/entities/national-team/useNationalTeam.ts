import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { NationalTeamsService } from '@/services/entities/national-teams.service.ts';
import { useQuery } from '@tanstack/react-query';
import { nationalTeamKeys } from './national-team-keys.ts';

export const useNationalTeam = (
  nationalTeamId: number | undefined,
  careerId: number | undefined,
) => {
  const nationalTeamQuery = useQuery({
    queryKey: nationalTeamKeys.detail(nationalTeamId),
    queryFn: () => {
      if (nationalTeamId === undefined)
        throw new ValueIsRequiredException('National Team ID');
      return NationalTeamsService.getById(nationalTeamId);
    },
    enabled: nationalTeamId !== undefined,
  });

  const squadQuery = useQuery({
    queryKey: nationalTeamKeys.squad(nationalTeamId, careerId),
    queryFn: () => {
      if (nationalTeamId === undefined)
        throw new ValueIsRequiredException('National Team ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return NationalTeamsService.getCurrentSquad(nationalTeamId, careerId);
    },
    enabled: nationalTeamId !== undefined && careerId !== undefined,
  });

  const managerHistoryQuery = useQuery({
    queryKey: nationalTeamKeys.managerHistory(nationalTeamId, careerId),
    queryFn: () => {
      if (nationalTeamId === undefined)
        throw new ValueIsRequiredException('National Team ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return NationalTeamsService.getManagerHistory(nationalTeamId, careerId);
    },
    enabled: nationalTeamId !== undefined && careerId !== undefined,
  });

  return {
    nationalTeam: {
      data: nationalTeamQuery.data,
      isLoading: nationalTeamQuery.isLoading,
      isError: nationalTeamQuery.isError,
    },
    squad: {
      data: squadQuery.data,
      isLoading: squadQuery.isLoading,
      isError: squadQuery.isError,
    },
    managerHistory: {
      data: managerHistoryQuery.data,
      isLoading: managerHistoryQuery.isLoading,
      isError: managerHistoryQuery.isError,
    },
  };
};
