import type { MatchResponseDto } from "../../models/match.ts";
import { api } from "../api.ts";

export class MatchesService {
  static async getMatch(id: number): Promise<MatchResponseDto> {
    const { data } = await api.get(`/matches/${id}`);
    return data;
  }
}
