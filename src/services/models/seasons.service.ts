import type { Season } from "../../models/season.ts";
import { api } from "../api.ts";

export class SeasonsService {
  static async getCurrent(): Promise<Season[]> {
    const { data } = await api.get<Season[]>("/seasons/current");
    return data;
  }
}
