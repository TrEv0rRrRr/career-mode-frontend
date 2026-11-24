import { SeasonsService } from '@/services/entities/seasons.service.ts';
import { useQuery } from '@tanstack/react-query';
import { seasonKeys } from './season-keys.ts';

export const useSeasons = () => {
  return useQuery({
    queryKey: seasonKeys.current(),
    queryFn: SeasonsService.getCurrent,
  });
};
