import type { Club, ClubManagerHistory, ClubSquad } from '@/entities/club';
import type { Match } from '@/entities/match.ts';
import { api } from '../api';

export class ClubsService {
  static async getClubs(): Promise<Club[]> {
    const { data } = await api.get<Club[]>('/clubs');
    return data;
  }

  static async getClubMatches(
    clubId: number,
    careerId: number,
  ): Promise<Match[]> {
    if (!clubId) throw new Error();
    const { data } = await api.get<Match[]>(
      `/clubs/${careerId}/${clubId}/matches`,
    );
    return data;
  }

  static async getClubById(clubId: number): Promise<Club> {
    const { data } = await api.get<Club>(`/clubs/${clubId}`);
    return data;
  }

  static async getSquad(
    clubId: number,
    careerId: number,
  ): Promise<ClubSquad[]> {
    const { data } = await api.get<ClubSquad[]>(
      `/clubs/${careerId}/${clubId}/squad`,
    );

    return data;
  }

  static async getManagerHistory(
    clubId: number,
    careerId: number,
  ): Promise<ClubManagerHistory[]> {
    const { data } = await api.get<ClubManagerHistory[]>(
      `/clubs/${careerId}/${clubId}/managers/history`,
    );

    return data;
  }
}
