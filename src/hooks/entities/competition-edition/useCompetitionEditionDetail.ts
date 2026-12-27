import { CompetitionEditionsService } from '@/services/entities/competition-editions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionEditionKeys } from './competition-edition-keys.ts';

export function useCompetitionEditionDetail(
  editionId: number,
  careerId: number | undefined,
) {
  const editionFixtureQuery = useQuery({
    queryKey: competitionEditionKeys.matches(editionId, careerId),
    queryFn: () => CompetitionEditionsService.getFixture(editionId),
  });

  const editionDetailQuery = useQuery({
    queryKey: competitionEditionKeys.detail(editionId),
    queryFn: () => CompetitionEditionsService.getEditionById(editionId),
  });

  return {
    editionFixture: editionFixtureQuery.data,
    editionDetail: editionDetailQuery.data,
    isLoading: editionFixtureQuery.isLoading || editionDetailQuery.isLoading,
  };
}
