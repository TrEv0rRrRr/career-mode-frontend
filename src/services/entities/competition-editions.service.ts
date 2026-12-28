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

  static async getFixture(
    editionId: number,
    careerId: number,
  ): Promise<Match[]> {
    const { data } = await api.get<Match[]>(
      `/competitions/${careerId}/editions/${editionId}/matches`,
    );
    return data;
  }

  static async getEditionById(
    editionId: number,
    careerId: number,
  ): Promise<CompetitionEdition> {
    const { data } = await api.get<CompetitionEdition>(
      `/competitions/${careerId}/editions/${editionId}`,
    );
    return data;
  }

  // ! Cambiar tipo de rpta (api.get<>())
  static async getLeagueStandings(editionId: number, careerId: number) {
    const { data } = await api.get<void>(
      `/competitions/${careerId}/editions/${editionId}/standings`,
    );

    return data;
  }
}
