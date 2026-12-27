import type { CompetitionEdition } from '@/entities/competitions/competition-edition.ts';
import type { Match } from '@/entities/match.ts';
import { api } from '../api.ts';

export class CompetitionEditionsService {
  static async getCurrent(careerId: number): Promise<CompetitionEdition[]> {
    const { data } = await api.get<CompetitionEdition[]>(
      `/competitions/${careerId}/editions/season/current`,
    );
    return data;
  }

  static async getFixture(editionId: number): Promise<Match[]> {
    const { data } = await api.get<Match[]>(
      `/competitions/editions/${editionId}/matches`,
    );
    return data;
  }

  static async getEditionById(editionId: number): Promise<CompetitionEdition> {
    const { data } = await api.get<CompetitionEdition>(
      `/competitions/editions/${editionId}`,
    );
    return data;
  }
}
