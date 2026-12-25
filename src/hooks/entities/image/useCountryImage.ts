import { ImagesService } from '@/services/entities/images.service.ts';
import { ImageEntityType } from '@/types/enums.ts';
import { useQuery } from '@tanstack/react-query';
import { imageKeys } from './image-keys.ts';

export const useCountryImage = (countryId: number) => {
  return useQuery({
    queryKey: imageKeys.byId(countryId, ImageEntityType.COUNTRIES),
    queryFn: () => ImagesService.getCountryImage(countryId),
  });
};
