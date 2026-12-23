import type { PreferredFoot } from '@/types/enums.ts';

export interface Player {
  id: number;
  name: string;
  face: string | null;
  nationality: string;
  birthDate: string;
  preferredFoot: PreferredFoot;
  overall: number;
  height: number;
  weight: number;
}

export type PlayerSummary = Pick<
  Player,
  'id' | 'name' | 'face' | 'nationality'
>;
