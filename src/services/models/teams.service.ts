import type { Team } from "../../models/team";
import { api } from "../api";

export const getTeams = async (): Promise<Team[]> => {
  const { data } = await api.get<Team[]>("/teams");
  return data;
};
