import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { SeasonsService } from '@/services/entities/seasons.service.ts';
import { useQuery } from '@tanstack/react-query';
import { seasonKeys } from './season-keys.ts';

export const useCurrentSeason = (careerId: number | undefined) => {
  return useQuery({
    queryKey: seasonKeys.current(careerId),
    queryFn: () => {
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return SeasonsService.getCurrent(careerId);
    },
    enabled: careerId !== undefined,
  });
};
