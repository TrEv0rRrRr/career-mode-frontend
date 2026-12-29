import type { PreferredFoot } from '@/types/enums.ts';
import type { ClubSummary } from './club.ts';
import type { NationalTeamSummary } from './national-team.ts';

export interface Player {
  id: number;
  name: string;
  countryId: number;
  birthDate: string;
  preferredFoot: PreferredFoot;
  overall: number;
  height: number;
  weight: number;
  potential: number;
}

export type PlayerSummary = Pick<
  Player,
  'id' | 'name' | 'countryId' | 'overall'
>;

export interface PlayerPosition {
  name: string;
  code: string;
  isPrimary: boolean;
}

interface PlayerTeamHistory {
  jerseyNumber: number;
  startDate: string;
  endDate: string | null;
}

export interface PlayerClubHistory extends PlayerTeamHistory {
  club: ClubSummary;
}

export interface PlayerCallUpHistory extends PlayerTeamHistory {
  nationalTeam: NationalTeamSummary;
}
