import type { Club } from '@/entities/club';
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
      `/clubs/${clubId}/${careerId}/matches`,
    );
    return data;
  }

  static async getClubById(clubId: number): Promise<Club> {
    const { data } = await api.get<Club>(`/clubs/${clubId}`);
    return data;
  }
}
