import type { Season } from '@/entities/season.ts';

export type TransferRecord = Season['transfers'][number] & {
  seasonId: number;
  seasonCode: string;
};
