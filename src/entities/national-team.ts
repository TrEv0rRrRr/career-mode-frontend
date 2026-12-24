import type { Confederation } from '../types/enums.ts';

export type NationalTeam = {
  id: number;
  name: string;
  stadium: string;
  confederation: Confederation;
};

export type NationalTeamSummary = Omit<NationalTeam, 'stadium'>;
