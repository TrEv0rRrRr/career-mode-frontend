import type { Competition } from "../../models/competitions/competition.ts";
import { api } from "../api.ts";

export class CompetitionsService {
  static async getCompetitions(): Promise<Competition[]> {
    const { data } = await api.get("/competitions");
    return data;
  }
}
