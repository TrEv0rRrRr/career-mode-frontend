import { CompetitionFormat, CompetitionType } from "../../types/enums.ts";

export interface Competition {
  id: number;
  name: string;
  logo: string | null;
  type: CompetitionType;
  format: CompetitionFormat;
}

export type CompetitionSummary = Omit<Competition, "type" | "format">;
