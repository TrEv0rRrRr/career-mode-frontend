import type { Stadium } from '@/entities/stadium.ts';
import { api } from '../api.ts';

export class StadiumsService {
  static async getStadiumById(stadiumId: number) {
    const { data } = await api.get<Stadium>(`/stadiums/${stadiumId}`);
    return data;
  }
}
