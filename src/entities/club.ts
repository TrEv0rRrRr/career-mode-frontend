import type { Confederation } from '../types/enums.ts';

export interface Club {
  id: number;
  name: string;
  logo: string | null;
  country: string;
  confederation: Confederation;
  manager: string | null;
  stadium: string;
  league: string;
  primaryColor: string;
  secondaryColor: string;
}

export type ClubSummary = Omit<
  Club,
  'manager' | 'stadium' | 'league' | 'primaryColor' | 'secondaryColor'
>;
