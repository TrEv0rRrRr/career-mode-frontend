import type { Career } from '@/entities/career.ts';
import { api } from '../api.ts';

export class CareersService {
  static async getCareerById(careerId: number | undefined): Promise<Career> {
    const { data } = await api.get<Career>(`/careers/${careerId}`);
    return data;
  }
}
