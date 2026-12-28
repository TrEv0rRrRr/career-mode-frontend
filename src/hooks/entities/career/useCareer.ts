import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { CareersService } from '@/services/entities/careers.service.ts';
import { useMutation, useQuery } from '@tanstack/react-query';
import { careerKeys } from './career-keys.ts';

export const useCareer = (careerId: number | undefined) => {
  return useQuery({
    queryKey: careerKeys.byId(careerId),
    queryFn: () => {
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return CareersService.getCareerById(careerId);
    },
    enabled: careerId !== undefined,
  });
};

export const useCreateCareer = () => {
  return useMutation({
    mutationFn: CareersService.createCareer,
  });
};
