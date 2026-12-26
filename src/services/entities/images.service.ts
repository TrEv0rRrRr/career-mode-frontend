import type { Image } from '@/entities/image.ts';
import type { ImageEntityType } from '@/types/enums.ts';
import { api } from '../api.ts';

export class ImagesService {
  static async getImagesByEntityType(entityType: ImageEntityType) {
    const { data } = await api.get<Image[]>('/images/many', {
      params: { entityType },
    });

    return data;
  }

  static async getClubImage(clubId: number | undefined) {
    const { data } = await api.get<Image>(`/images/clubs/${clubId}'`);

    return data;
  }
}
