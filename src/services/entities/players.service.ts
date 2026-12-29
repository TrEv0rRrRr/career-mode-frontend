import type {
  Player,
  PlayerCallUpHistory,
  PlayerClubHistory,
  PlayerPosition,
} from '@/entities/player.ts';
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

  static async getPlayerPositions(playerId: number): Promise<PlayerPosition[]> {
    const { data } = await api.get<PlayerPosition[]>(
      `/players/${playerId}/positions`,
    );

    return data;
  }

  static async getClubHistory(
    playerId: number,
    careerId: number,
  ): Promise<PlayerClubHistory[]> {
    const { data } = await api.get<PlayerClubHistory[]>(
      `/players/${careerId}/${playerId}/clubs/history`,
    );
    return data;
  }

  static async getCallUpHistory(
    playerId: number,
    careerId: number,
  ): Promise<PlayerCallUpHistory[]> {
    const { data } = await api.get<PlayerCallUpHistory[]>(
      `/players/${careerId}/${playerId}/national-team/call-up/history`,
    );
    return data;
  }
}
