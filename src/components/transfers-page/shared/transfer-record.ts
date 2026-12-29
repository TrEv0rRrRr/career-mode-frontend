import type { Season } from '@/entities/season.ts';

export type TransferRecord = Season['transfers'][number] & {
  seasonId: number;
  seasonCode: string;
};

export const getTransferRecords = (
  seasons: Season[] | undefined,
): TransferRecord[] =>
  (seasons ?? []).flatMap((season) =>
    season.transfers.map((transfer) => ({
      ...transfer,
      seasonId: season.id,
      seasonCode: season.code,
    })),
  );
