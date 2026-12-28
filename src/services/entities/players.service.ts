import type { Player } from '@/entities/player.ts';
import { api } from '../api.ts';

export class PlayersService {
  static async getPlayers(): Promise<Player[]> {
    const { data } = await api.get<Player[]>('/players');
    return data;
  }

  static async getPlayerById(playerId: number): Promise<Player> {
    const { data } = await api.get<Player>(`/players/${playerId}`);
    return data;
  }
}
