import { CareersService } from '@/services/entities/careers.service.ts';
import { useQuery } from '@tanstack/react-query';

export const useCareer = (clubId: number) => {
  const careerQuery = useQuery({
    queryKey: ['careers', 'current'],
    queryFn: () => CareersService.getCurrentCareerByClubId(clubId),
  });

  return {
    career: careerQuery.data,
    selectedClubId: careerQuery.data?.clubId,
  };
};
