import type { ClubSummary } from './club.ts';
import type { NationalTeamSummary } from './national-team.ts';

interface ManagerTeam {
  id: number;
  startDate: string;
  endDate: string | null;
}

export interface ManagerClubResponseDto extends ManagerTeam {
  club: Omit<ClubSummary, 'confederation'>;
}

export interface ManagerNationalTeamResponseDto extends ManagerTeam {
  nationalTeam: Omit<NationalTeamSummary, 'confederation'>;
}

export interface Manager {
  id: number;
  name: string;
  countryId: number;
  birthDate: string;
}

export type ManagerSummary = Omit<Manager, 'birthDate'>;

interface ManagerTeamHistory {
  id: number;
  startDate: string;
  endDate: string | null;
}

export interface ManagerClubHistory extends ManagerTeamHistory {
  club: ClubSummary;
}

export interface ManagerNationalTeamHistory extends ManagerTeamHistory {
  nationalTeam: NationalTeamSummary;
}
