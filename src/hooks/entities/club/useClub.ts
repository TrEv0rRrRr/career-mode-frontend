import { ClubsService } from '@/services/entities/clubs.service.ts';
import { useQuery } from '@tanstack/react-query';
import { clubKeys } from './club-keys.ts';

export const useClub = (clubId: number) => {
  return useQuery({
    queryKey: clubKeys.detail(clubId),
    queryFn: () => ClubsService.getClubById(clubId),
  });
};
