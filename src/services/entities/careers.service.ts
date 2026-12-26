import type { Career } from '@/entities/career.ts';
import { api } from '../api.ts';

export class CareersService {
  static async getCareers(): Promise<Career[]> {
    const { data } = await api.get<Career[]>('/careers');
    return data;
  }

  static async getCareerById(careerId: number): Promise<Career> {
    const { data } = await api.get<Career>(`/careers/${careerId}`);
    return data;
  }
}
