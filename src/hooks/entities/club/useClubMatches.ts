import { ClubsService } from '@/services/entities/clubs.service.ts';
import { useQuery } from '@tanstack/react-query';
import { clubKeys } from './club-keys.ts';

export const useClubMatches = (
  clubId: number,
  careerId: number | undefined,
) => {
  return useQuery({
    queryKey: clubKeys.matches(clubId, careerId),
    queryFn: () => {
      if (careerId === undefined) throw new Error('Career ID is required');
      return ClubsService.getClubMatches(clubId, careerId);
    },
    enabled: careerId !== undefined,
  });
};
