import type { Season } from '@/entities/season.ts';
import { api } from '../api.ts';

export class SeasonsService {
  static async getCurrent(careerId: number): Promise<Season> {
    const { data } = await api.get<Season>(`/seasons/${careerId}/current`);
    return data;
  }

  static async getSeasons(careerId: number): Promise<Season[]> {
    const { data } = await api.get<Season[]>(`/seasons/${careerId}`);
    return data;
  }
}
