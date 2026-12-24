import type { ImageEntityType } from '@/types/enums.ts';
import { api } from '../api.ts';

export class ImagesService {
  static async getImagesByEntityType(entityType: ImageEntityType) {
    const { data } = await api.get(`/images/many?entityType=${entityType}`);

    return data;
  }
}
