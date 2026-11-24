import type { ClubSummary } from './club.ts';
import type { NationalTeamSummary } from './national-team.ts';

interface ManagerTeam {
  id: number;
  startDate: Date;
  endDate: Date | null;
}

interface ManagerClubResponseDto extends ManagerTeam {
  club: Omit<ClubSummary, 'confederation'>;
}

interface ManagerNationalTeamResponseDto extends ManagerTeam {
  nationalTeam: Omit<NationalTeamSummary, 'confederation'>;
}

export interface Manager {
  id: number;
  name: string;
  face: string | null;
  nationality: string;
  birthDate: Date;
  currentClub: Omit<ManagerClubResponseDto, 'id'> | null;
  currentNationalTeam: Omit<ManagerNationalTeamResponseDto, 'id'> | null;
}

export type ManagerSummary = Omit<
  Manager,
  'birthDate' | 'currentClub' | 'currentNationalTeam'
>;
