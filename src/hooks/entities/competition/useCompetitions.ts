import { CompetitionsService } from '@/services/entities/competitions.service.ts';
import type { CompetitionFormat, CompetitionType } from '@/types/enums.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionKeys } from './competition-keys.ts';

export const useCompetitions = (
  format?: CompetitionFormat,
  type?: CompetitionType,
) => {
  return useQuery({
    queryKey: competitionKeys.all,
    queryFn: () => CompetitionsService.getCompetitions(format, type),
  });
};
