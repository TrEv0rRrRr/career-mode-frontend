import { ImagesService } from '@/services/entities/images.service.ts';
import { useQuery } from '@tanstack/react-query';

export const useClubImage = (clubId: number | undefined) => {
  return useQuery({
    queryKey: ['images', clubId],
    queryFn: () => {
      if (clubId === undefined) throw new Error('Club ID is required');
      return ImagesService.getClubImage(clubId);
    },
    enabled: clubId !== undefined,
  });
};
