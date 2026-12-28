import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { ClubsService } from '@/services/entities/clubs.service.ts';
import { useQuery } from '@tanstack/react-query';
import { clubKeys } from './club-keys.ts';

export const useClub = (clubId: number | undefined) => {
  return useQuery({
    queryKey: clubKeys.detail(clubId),
    queryFn: () => {
      if (clubId === undefined) throw new ValueIsRequiredException('Club ID');
      return ClubsService.getClubById(clubId);
    },
    enabled: clubId !== undefined,
  });
};
