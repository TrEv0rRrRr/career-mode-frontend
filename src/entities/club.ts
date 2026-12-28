import type { Confederation } from '../types/enums.ts';
import type { Stadium } from './stadium.ts';

export interface Club {
  id: number;
  name: string;
  countryId: number;
  confederation: Confederation;
  initialLeagueId: number;
  primaryColor: string;
  secondaryColor: string;
  foundationDate: string;
  stadium: Stadium;
}

export type ClubSummary = Omit<
  Club,
  | 'stadium'
  | 'initialLeagueId'
  | 'primaryColor'
  | 'secondaryColor'
  | 'foundationDate'
>;
