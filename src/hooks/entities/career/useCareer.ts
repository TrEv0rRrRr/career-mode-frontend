import { CareersService } from '@/services/entities/careers.service.ts';
import { useQuery } from '@tanstack/react-query';

export const useCareer = (careerId: number | undefined) => {
  return useQuery({
    queryKey: ['careers', careerId],
    queryFn: () => {
      if (careerId === undefined) throw new Error('Career ID is required');
      return CareersService.getCareerById(careerId);
    },
    enabled: careerId !== undefined,
  });
};
