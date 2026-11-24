import { CompetitionsService } from '@/services/entities/competitions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionKeys } from './competition-keys.ts';

export const useCompetitions = () => {
  return useQuery({
    queryKey: competitionKeys.all,
    queryFn: CompetitionsService.getCompetitions,
  });
};
