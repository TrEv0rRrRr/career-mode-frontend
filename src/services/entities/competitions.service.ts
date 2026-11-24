import type { Competition } from '@/entities/competitions/competition.ts';
import { api } from '../api.ts';

export class CompetitionsService {
  static async getCompetitions(): Promise<Competition[]> {
    const { data } = await api.get('/competitions');
    return data;
  }

  static async getCompetitionById(compId: number): Promise<Competition> {
    const { data } = await api.get(`/competitions/${compId}`);
    return data;
  }
}
