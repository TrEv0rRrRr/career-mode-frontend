import type {
  NationalTeam,
  NationalTeamManagerHistory,
  NationalTeamSquad,
} from '@/entities/national-team.ts';
import { api } from '../api.ts';

export class NationalTeamsService {
  static async getAll(): Promise<NationalTeam[]> {
    const { data } = await api.get<NationalTeam[]>('/national-teams');
    return data;
  }

  static async getById(nationalTeamId: number): Promise<NationalTeam> {
    const { data } = await api.get<NationalTeam>(
      `/national-teams/${nationalTeamId}`,
    );
    return data;
  }

  static async getCurrentSquad(
    nationalTeamId: number,
    careerId: number,
  ): Promise<NationalTeamSquad[]> {
    const { data } = await api.get<NationalTeamSquad[]>(
      `/national-teams/${careerId}/${nationalTeamId}/players`,
    );
    return data;
  }

  static async getManagerHistory(
    nationalTeamId: number,
    careerId: number,
  ): Promise<NationalTeamManagerHistory[]> {
    const { data } = await api.get<NationalTeamManagerHistory[]>(
      `/national-teams/${careerId}/${nationalTeamId}/managers/history`,
    );
    return data;
  }

  // ! Cambiar tipo de retorno
  static async getNationalTeamMatches(
    nationalTeamId: number,
    careerId: number,
  ) {
    const { data } = await api.get<void>(
      `/national-teams/${careerId}/${nationalTeamId}/matches`,
    );
    return data;
  }
}
