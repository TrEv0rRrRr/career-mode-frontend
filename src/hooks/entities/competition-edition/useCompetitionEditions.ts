import { CompetitionEditionsService } from '@/services/entities/competition-editions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionEditionKeys } from './competition-edition-keys.ts';

export function useCompetitionEditions(editionId: number) {
  const currentEditionsQuery = useQuery({
    queryKey: competitionEditionKeys.current(),
    queryFn: CompetitionEditionsService.getCurrent,
  });

  const editionFixtureQuery = useQuery({
    queryKey: competitionEditionKeys.matches(editionId),
    queryFn: () => CompetitionEditionsService.getFixture(editionId),
  });

  return {
    currentEditions: currentEditionsQuery.data,
    editionFixture: editionFixtureQuery.data,
    isLoading: currentEditionsQuery.isLoading || editionFixtureQuery.isLoading,
  };
}
