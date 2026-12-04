import type { PreferredFoot } from '@/types/enums.ts';

export interface Player {
  id: number;
  name: string;
  face: string | null;
  nationality: string;
  birthDate: Date;
  preferredFoot: PreferredFoot;
  overall: number;
  height: number;
  weight: number;
  currentClub: string | null;
  nationalTeam: string | null;
}

export type PlayerSummary = Pick<
  Player,
  'id' | 'name' | 'face' | 'nationality' | 'currentClub' | 'nationalTeam'
>;
