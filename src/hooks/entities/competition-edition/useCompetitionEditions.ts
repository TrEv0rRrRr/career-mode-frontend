import { CompetitionEditionsService } from '@/services/entities/competition-editions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionEditionKeys } from './competition-edition-keys.ts';

export function useCompetitionEditions() {
  return useQuery({
    queryKey: competitionEditionKeys.current(),
    queryFn: CompetitionEditionsService.getCurrent,
  });
}
