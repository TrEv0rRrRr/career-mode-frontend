import type { PreferredFoot } from '@/types/enums.ts';

export interface Player {
  id: number;
  name: string;
  countryId: number;
  birthDate: string;
  preferredFoot: PreferredFoot;
  overall: number;
  height: number;
  weight: number;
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
