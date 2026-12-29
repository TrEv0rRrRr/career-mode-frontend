import type { ManagerTeam } from '@/types/manager-team.ts';
import type { Confederation } from '../types/enums.ts';
import type { Player } from './player.ts';
import type { StadiumSummary } from './stadium.ts';

export interface Club {
  id: number;
  name: string;
  shortName: string;
  countryId: number;
  confederation: Confederation;
  initialLeagueId: number;
  primaryColor: string;
  secondaryColor: string;
  foundationDate: string;
  stadium: StadiumSummary;
}

export type ClubSummary = Omit<
  Club,
  | 'stadium'
  | 'initialLeagueId'
  | 'primaryColor'
  | 'secondaryColor'
  | 'foundationDate'
  | 'shortName'
>;

export interface ClubSquad {
  id: number;
  jerseyNumber: number;
  startDate: string;
  endDate: string | null;
  player: Player;
}

export interface ClubManagerHistory extends ManagerTeam {
  clubId: number;
}
