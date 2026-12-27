import { CompetitionEditionsService } from '@/services/entities/competition-editions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionEditionKeys } from './competition-edition-keys.ts';

export function useCompetitionEditions(careerId: number | undefined) {
  return useQuery({
    queryKey: competitionEditionKeys.current(careerId),
    queryFn: () => {
      if (careerId === undefined) throw new Error('Career ID is required');
      return CompetitionEditionsService.getCurrent(careerId);
    },
    enabled: careerId !== undefined,
  });
}
