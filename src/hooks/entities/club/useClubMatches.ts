import { ClubsService } from '@/services/entities/clubs.service.ts';
import { useQuery } from '@tanstack/react-query';
import { clubKeys } from './club-keys.ts';

export const useClubMatches = (
  clubId: number | undefined,
  careerId: number | undefined,
) => {
  return useQuery({
    queryKey: clubKeys.matches(clubId, careerId),
    queryFn: () => {
      if (clubId === undefined) throw new Error('Club ID is required');
      if (careerId === undefined) throw new Error('Career ID is required');
      return ClubsService.getClubMatches(clubId, careerId);
    },
    enabled: clubId !== undefined && careerId !== undefined,
  });
};
