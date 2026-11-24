import type { Club } from "../../models/club";
import { api } from "../api";

export class ClubsService {
  static async getClubs(): Promise<Club[]> {
    const { data } = await api.get<Club[]>("/clubs");
    return data;
  }
}
