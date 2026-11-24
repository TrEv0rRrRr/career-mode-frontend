import type { Player } from '@/models/player.ts';
import { api } from '../api.ts';

export class PlayersService {
  static async getPlayers(): Promise<Player[]> {
    const { data } = await api.get<Player[]>('/players');
    return data;
  }
}
