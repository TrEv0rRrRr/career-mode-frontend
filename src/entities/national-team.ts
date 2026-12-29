import type { ManagerTeam } from '@/types/manager-team.ts';
import type { Confederation } from '../types/enums.ts';
import type { Player } from './player.ts';
import type { StadiumSummary } from './stadium.ts';

export type NationalTeam = {
  id: number;
  name: string;
  shortName: string;
  primaryColor: string;
  secondaryColor: string;
  foundationDate: string;
  stadium: StadiumSummary;
  confederation: Confederation;
  countryId: number;
};

export type NationalTeamSummary = Omit<
  NationalTeam,
  'stadium' | 'foundationDate' | 'primaryColor' | 'secondaryColor' | 'shortName'
>;

export interface NationalTeamManagerHistory extends ManagerTeam {
  nationalTeamId: number;
}

export interface NationalTeamSquad {
  jerseyNumber: number;
  startDate: string;
  player: Player;
}
