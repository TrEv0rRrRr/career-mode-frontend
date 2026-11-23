import type { Club } from "../../models/club";
import { api } from "../api";

export const getClubs = async (): Promise<Club[]> => {
  const { data } = await api.get<Club[]>("/clubs");
  return data;
};
