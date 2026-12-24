import type { Confederation } from '../types/enums.ts';

export interface Club {
  id: number;
  name: string;
  countryId: number;
  confederation: Confederation;
  stadium: string;
  initialLeagueId: number;
  primaryColor: string;
  secondaryColor: string;
}

export type ClubSummary = Omit<
  Club,
  'stadium' | 'initialLeagueId' | 'primaryColor' | 'secondaryColor'
>;
