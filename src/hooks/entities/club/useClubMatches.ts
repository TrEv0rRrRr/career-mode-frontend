import { ClubsService } from '@/services/entities/clubs.service.ts';
import { useQuery } from '@tanstack/react-query';
import { clubKeys } from './club-keys.ts';

export const useClubMatches = (clubId: number) => {
  return useQuery({
    queryKey: clubKeys.matches(clubId),
    queryFn: () => ClubsService.getClubMatches(clubId),
  });
};
