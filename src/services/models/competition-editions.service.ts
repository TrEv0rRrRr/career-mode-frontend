import type { CompetitionEdition } from '@/models/competitions/competition-edition.ts';
import type { Match } from '@/models/match.ts';
import { api } from '../api.ts';

export class CompetitionEditionsService {
  static async getCurrent(): Promise<CompetitionEdition[]> {
    const { data } = await api.get<CompetitionEdition[]>(
      '/competitions/editions/season/current',
    );
    return data;
  }

  static async getFixture(editionId: number): Promise<Match[]> {
    const { data } = await api.get<Match[]>(
      `/competitions/editions/${editionId}/matches`,
    );
    return data;
  }
}
