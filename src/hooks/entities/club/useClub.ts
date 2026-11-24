import { ClubsService } from '@/services/entities/clubs.service.ts';
import { useQuery } from '@tanstack/react-query';
import { clubKeys } from './club-keys.ts';

export const useClubs = () => {
  const allClubsQuery = useQuery({
    queryKey: clubKeys.all,
    queryFn: ClubsService.getClubs,
  });

  return {
    allClubs: allClubsQuery.data,
    isLoading: allClubsQuery.isLoading,
    isError: allClubsQuery.isError,
  };
};
