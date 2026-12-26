import { CareersService } from '@/services/entities/careers.service.ts';
import { useQuery } from '@tanstack/react-query';
import { careerKeys } from './career-keys.ts';

export const useCareers = (enabled = true) => {
  return useQuery({
    queryKey: careerKeys.all,
    queryFn: CareersService.getCareers,
    enabled,
  });
};
