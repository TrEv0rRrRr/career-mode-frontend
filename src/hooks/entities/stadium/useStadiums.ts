import { StadiumsService } from '@/services/entities/stadiums.service.ts';
import { useQuery } from '@tanstack/react-query';
import { stadiumKeys } from './stadium-keys.ts';

export const useStadiums = () => {
  return useQuery({
    queryKey: stadiumKeys.all,
    queryFn: StadiumsService.getAll,
  });
};
