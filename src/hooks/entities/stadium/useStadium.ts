import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { StadiumsService } from '@/services/entities/stadiums.service.ts';
import { useQuery } from '@tanstack/react-query';
import { stadiumKeys } from './stadium-keys.ts';

export const useStadium = (stadiumId: number | undefined) => {
  return useQuery({
    queryKey: stadiumKeys.detail(stadiumId),
    queryFn: () => {
      if (stadiumId === undefined)
        throw new ValueIsRequiredException('Stadium ID');
      return StadiumsService.getStadiumById(stadiumId);
    },
    enabled: stadiumId !== undefined,
  });
};
