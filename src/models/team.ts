import type { Confederation } from "../types/Confederation.ts";

export interface Team {
  id: number;
  name: string;
  logo: string | null;
  country: string;
  confederation: Confederation;
  manager: string | null;
  stadium: string;
  league: string;
}
