import { CareersService } from '@/services/entities/careers.service.ts';
import { useMutation } from '@tanstack/react-query';

export const useCompleteCareer = () => {
  return useMutation({
    mutationFn: CareersService.completeCareer,
  });
};
