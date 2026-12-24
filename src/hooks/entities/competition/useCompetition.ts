import { CompetitionsService } from '@/services/entities/competitions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionKeys } from './competition-keys.ts';

export const useCompetition = (id: number) => {
  return useQuery({
    queryKey: competitionKeys.detail(id),
    queryFn: () => CompetitionsService.getCompetitionById(id),
  });
};
