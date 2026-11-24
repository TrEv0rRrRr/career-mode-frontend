import type { CompetitionEdition } from "../../models/competitions/competition-edition.ts";
import { api } from "../api.ts";

export class CompetitionEditionsService {
  static async getCurrent(): Promise<CompetitionEdition[]> {
    const { data } = await api.get<CompetitionEdition[]>(
      "/competitions/editions/season/current",
    );
    return data;
  }
}
