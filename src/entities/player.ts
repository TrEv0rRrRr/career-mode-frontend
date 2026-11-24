import type { PreferredFoot } from '@/types/enums.ts';

export interface Player {
  id: number;
  name: string;
  birthDate: Date;
  nationality: string;
  preferredFoot: PreferredFoot;
  overall: number;
  height: number;
  weight: number;
  face: string | null;
}
