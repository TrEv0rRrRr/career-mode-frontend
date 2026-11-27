import type { Career } from '@/entities/career.ts';
import { api } from '../api.ts';

export class CareersService {
  static async getCurrentCareerByClubId(clubId: number): Promise<Career> {
    const { data } = await api.get<Career>(`/careers/current/club/${clubId}`);
    return data;
  }

  static async getCareerById(careerId: number): Promise<Career> {
    const { data } = await api.get<Career>(`/careers/${careerId}`);
    return data;
  }
}
