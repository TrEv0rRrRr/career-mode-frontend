import type { Career } from '@/entities/career.ts';
import { api } from '../api.ts';
import type { CreateCareerDto } from '../dto/career/create-career.dto.ts';

export class CareersService {
  static async getCareers(): Promise<Career[]> {
    const { data } = await api.get<Career[]>('/careers');
    return data;
  }

  static async getCareerById(careerId: number): Promise<Career> {
    const { data } = await api.get<Career>(`/careers/${careerId}`);
    return data;
  }

  static async createCareer(body: CreateCareerDto) {
    const { data } = await api.post<Career>('/careers', body);
    return data;
  }

  static async completeCareer(careerId: number | undefined) {
    if (careerId === undefined) throw new Error('Career ID is required');
    const { data } = await api.patch<void>(`/careers/${careerId}/complete`);
    return data;
  }
}
