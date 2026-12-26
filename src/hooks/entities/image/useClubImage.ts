import { ImagesService } from '@/services/entities/images.service.ts';
import { useQuery } from '@tanstack/react-query';

export const useClubImage = (clubId: number | undefined) => {
  return useQuery({
    queryKey: ['images', clubId],
    queryFn: () => ImagesService.getClubImage(clubId),
    enabled: clubId !== undefined,
  });
};
