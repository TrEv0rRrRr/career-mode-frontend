import { ImagesService } from '@/services/entities/images.service.ts';
import { ImageEntityType } from '@/types/enums.ts';
import { useQuery } from '@tanstack/react-query';
import { imageKeys } from './image-keys.ts';

export const useImages = (entityType: ImageEntityType) => {
  return useQuery({
    queryKey: imageKeys.byType(entityType),
    queryFn: () => ImagesService.getImagesByEntityType(entityType),
    staleTime: 1000 * 60 * 60 * 24 * 365,
    gcTime: 1000 * 60 * 60 * 24 * 365,
  });
};
