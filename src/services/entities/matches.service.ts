import type { Match } from '@/entities/match.ts';
import { api } from '../api.ts';

export class MatchesService {
  static async getMatch(id: number): Promise<Match> {
    const { data } = await api.get(`/matches/${id}`);
    return data;
  }
}
