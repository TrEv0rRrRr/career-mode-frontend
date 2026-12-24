import type { Competition } from '@/entities/competitions/competition.ts';
import type { CompetitionFormat, CompetitionType } from '@/types/enums.ts';
import { api } from '../api.ts';

export class CompetitionsService {
  static async getCompetitions(
    format?: CompetitionFormat,
    type?: CompetitionType,
  ): Promise<Competition[]> {
    const { data } = await api.get('/competitions', {
      params: { format, type },
    });
    return data;
  }

  static async getCompetitionById(compId: number): Promise<Competition> {
    const { data } = await api.get(`/competitions/${compId}`);
    return data;
  }
}
