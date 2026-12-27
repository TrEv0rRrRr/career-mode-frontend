import { SeasonsService } from '@/services/entities/seasons.service.ts';
import { useQuery } from '@tanstack/react-query';
import { seasonKeys } from './season-keys.ts';

export const useCurrentSeason = (careerId: number | undefined) => {
  return useQuery({
    queryKey: seasonKeys.current(careerId),
    queryFn: () => {
      if (careerId === undefined) throw new Error('Career ID is required');
      return SeasonsService.getCurrent(careerId);
    },
    enabled: careerId !== undefined,
  });
};
