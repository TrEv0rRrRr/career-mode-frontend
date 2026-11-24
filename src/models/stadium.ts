import type { ClubSummary } from "./club.ts";
import type { NationalTeamSummary } from "./national-team.ts";

export interface StadiumResponseDto {
  id: number;
  name: string;
  country: string;
  image: string | null;
  capacity: number;
  openingDate: Date;
  homeClub: ClubSummary;
  homeNationalTeam: NationalTeamSummary;
}

export type StadiumSummary = Omit<
  StadiumResponseDto,
  "capacity" | "openingDate" | "homeClub" | "homeNationalTeam"
>;
