import type { Season } from "../../models/season.ts";
import { api } from "../api.ts";

export const getCurrentSeason = async (): Promise<Season[]> => {
  const { data } = await api.get<Season[]>("/seasons/current");
  return data;
};
