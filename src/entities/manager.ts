import type { ClubSummary } from './club.ts';
import type { NationalTeamSummary } from './national-team.ts';

interface ManagerTeam {
  id: number;
  startDate: Date;
  endDate: Date | null;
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
  birthDate: Date;
}

export type ManagerSummary = Omit<Manager, 'birthDate'>;
