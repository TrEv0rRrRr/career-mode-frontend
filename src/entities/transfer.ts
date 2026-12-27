import type { TransferType } from '@/types/enums.ts';

export interface Transfer {
  id: number;
  fee: number;
  date: string;
  type: TransferType;
  playerId: number;
  seasonId: number;
  fromClubId: number | null;
  toClubId: number;
}
