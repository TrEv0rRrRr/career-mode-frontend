import { CareersService } from '@/services/entities/careers.service.ts';
import { useQuery } from '@tanstack/react-query';

export const useCareer = (careerId: number) => {
  useQuery({
    queryKey: ['careers', careerId],
    queryFn: () => CareersService.getCareerById(careerId),
  });
};
