import type { ClubSummary } from './club.ts';
import type { NationalTeamSummary } from './national-team.ts';

export interface Stadium {
  id: number;
  name: string;
  countryId: number;
  capacity: number;
  openingDate: Date;
  homeClub: ClubSummary | null;
  homeNationalTeam: NationalTeamSummary | null;
}

export type StadiumSummary = Omit<
  Stadium,
  'openingDate' | 'homeClub' | 'homeNationalTeam'
>;
