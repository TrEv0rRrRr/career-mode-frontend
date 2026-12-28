import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { CompetitionEditionsService } from '@/services/entities/competition-editions.service.ts';
import { CompetitionFormat } from '@/types/enums.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionEditionKeys } from './competition-edition-keys.ts';

export function useCompetitionEditionDetail(
  editionId: number | undefined,
  careerId: number | undefined,
) {
  // ? Trae partidos
  const editionFixtureQuery = useQuery({
    queryKey: competitionEditionKeys.matches(editionId, careerId),
    queryFn: () => {
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      if (editionId === undefined)
        throw new ValueIsRequiredException('Competition Edition ID');
      return CompetitionEditionsService.getFixture(editionId, careerId);
    },
    enabled: editionId !== undefined && careerId !== undefined,
  });

  // ? Detalles varios (participantes, datos de la competición)

  const editionDetailQuery = useQuery({
    queryKey: competitionEditionKeys.detail(editionId, careerId),
    queryFn: () => {
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      if (editionId === undefined)
        throw new ValueIsRequiredException('Competition Edition ID');
      return CompetitionEditionsService.getEditionById(editionId, careerId);
    },
    enabled: editionId !== undefined && careerId !== undefined,
  });

  // ? Posiciones de la liga
  // ! Solo usar en caso de q la competencia sea una liga

  const leagueStandingsQuery = useQuery({
    queryKey: competitionEditionKeys.leagueStandings(editionId, careerId),
    queryFn: () => {
      if (editionId === undefined)
        throw new ValueIsRequiredException('Competition Edition ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return CompetitionEditionsService.getLeagueStandings(editionId, careerId);
    },
    enabled:
      editionId !== undefined &&
      careerId !== undefined &&
      editionDetailQuery.data?.competition.format === CompetitionFormat.LEAGUE,
  });

  return {
    editionFixture: editionFixtureQuery.data,
    editionDetail: editionDetailQuery.data,
    leagueStandings: leagueStandingsQuery.data,
    isEditionDetailLoading: editionDetailQuery.isLoading,
    isEditionDetailError: editionDetailQuery.isError,
    isFixtureLoading: editionFixtureQuery.isLoading,
    isFixtureError: editionFixtureQuery.isError,
    isLoading:
      editionFixtureQuery.isLoading ||
      editionDetailQuery.isLoading ||
      leagueStandingsQuery.isLoading,
    isError:
      editionFixtureQuery.isError ||
      editionDetailQuery.isError ||
      leagueStandingsQuery.isError,
  };
}
