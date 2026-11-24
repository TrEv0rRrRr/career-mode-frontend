import { CompetitionsService } from '@/services/entities/competitions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionKeys } from './competition-keys.ts';

export const useCompetition = () => {
  return useQuery({
    queryKey: competitionKeys.all,
    queryFn: CompetitionsService.getCompetitions,
  });
};
