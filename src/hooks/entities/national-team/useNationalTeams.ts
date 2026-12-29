import { NationalTeamsService } from '@/services/entities/national-teams.service.ts';
import { useQuery } from '@tanstack/react-query';
import { nationalTeamKeys } from './national-team-keys.ts';

export const useNationalTeams = () => {
  return useQuery({
    queryKey: nationalTeamKeys.all,
    queryFn: NationalTeamsService.getAll,
  });
};
