import { CareersService } from '@/services/entities/careers.service.ts';
import { useQuery } from '@tanstack/react-query';

export const useCareer = (careerId: number) => {
  const careerQuery = useQuery({
    queryKey: ['careers', careerId],
    queryFn: () => CareersService.getCareerById(careerId),
  });

  return {
    career: careerQuery.data,
    selectedClubId: careerQuery.data?.clubId,
  };
};
