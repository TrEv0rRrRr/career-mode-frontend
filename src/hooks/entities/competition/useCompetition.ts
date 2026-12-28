import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { CompetitionsService } from '@/services/entities/competitions.service.ts';
import { useQuery } from '@tanstack/react-query';
import { competitionKeys } from './competition-keys.ts';

export const useCompetition = (id: number | undefined) => {
  return useQuery({
    queryKey: competitionKeys.detail(id),
    queryFn: () => {
      if (id === undefined)
        throw new ValueIsRequiredException('Competition ID');
      return CompetitionsService.getCompetitionById(id);
    },
    enabled: id !== undefined,
  });
};
