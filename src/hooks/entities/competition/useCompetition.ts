import { CompetitionsService } from '@/services/entities/competitions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionKeys } from './competition-keys.ts';

export const useCompetition = (compId: number) => {
  const allCompetitionsQuery = useQuery({
    queryKey: competitionKeys.all,
    queryFn: CompetitionsService.getCompetitions,
  });

  const competitionQuery = useQuery({
    queryKey: competitionKeys.detail(compId),
    queryFn: () => CompetitionsService.getCompetitionById(compId),
  });

  return {
    allCompetitions: allCompetitionsQuery.data,
    competition: competitionQuery.data,
    isLoading: allCompetitionsQuery.isLoading || competitionQuery.isLoading,
  };
};
