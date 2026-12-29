import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { ClubsService } from '@/services/entities/clubs.service.ts';
import { useQuery } from '@tanstack/react-query';
import { clubKeys } from './club-keys.ts';

export const useClub = (
  clubId: number | undefined,
  careerId: number | undefined,
) => {
  const clubQuery = useQuery({
    queryKey: clubKeys.detail(clubId),
    queryFn: () => {
      if (clubId === undefined) throw new ValueIsRequiredException('Club ID');
      return ClubsService.getClubById(clubId);
    },
    enabled: clubId !== undefined,
  });

  const squadQuery = useQuery({
    queryKey: clubKeys.squad(clubId, careerId),
    queryFn: () => {
      if (clubId === undefined) throw new ValueIsRequiredException('Club ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return ClubsService.getSquad(clubId, careerId);
    },
    enabled: clubId !== undefined && careerId !== undefined,
  });

  const managerHistoryQuery = useQuery({
    queryKey: clubKeys.managerHistory(clubId, careerId),
    queryFn: () => {
      if (clubId === undefined) throw new ValueIsRequiredException('Club ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return ClubsService.getManagerHistory(clubId, careerId);
    },
    enabled: clubId !== undefined && careerId !== undefined,
  });

  return {
    club: {
      data: clubQuery.data,
      isLoading: clubQuery.isLoading,
      isError: clubQuery.isError,
    },
    squad: {
      data: squadQuery.data,
      isLoading: squadQuery.isLoading,
      isError: squadQuery.isError,
    },
    managerHistory: {
      data: managerHistoryQuery.data,
      isLoading: managerHistoryQuery.isLoading,
      isError: managerHistoryQuery.isError,
    },
  };
};
