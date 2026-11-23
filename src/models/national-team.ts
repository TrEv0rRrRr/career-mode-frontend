import type { Confederation } from "../types/enums.ts";

export type NationalTeamSummary = {
  id: number;
  name: string;
  logo: string | null;
  confederation: Confederation;
};
