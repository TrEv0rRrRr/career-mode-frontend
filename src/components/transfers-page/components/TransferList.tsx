import type { Image } from '@/entities/image.ts';
import type { Season } from '@/entities/season.ts';
import { ArrowLeftRight } from 'lucide-react';
import TransferCard from '../shared/TransferCard.tsx';

type TransferRecord = Season['transfers'][number] & { seasonId: number };

interface TransferListProps {
  transfers: TransferRecord[];
  seasonLabels: Map<number, string>;
  playerById: Map<
    number,
    { overall: number; birthDate: string; countryId: number }
  >;
  countryNames: Map<number, string>;
  clubImages: Image[] | undefined;
  playerImages: Image[] | undefined;
  countryImages: Image[] | undefined;
}

const TransferList = ({
  transfers,
  seasonLabels,
  playerById,
  countryNames,
  clubImages,
  playerImages,
  countryImages,
}: TransferListProps) => {
  if (transfers.length === 0) {
    return (
      <div className='flex flex-col items-center rounded-xl border border-border bg-surface px-5 py-14 text-center'>
        <ArrowLeftRight
          size={30}
          className='mb-3 text-muted'
          aria-hidden='true'
        />
        <h2 className='font-semibold text-foreground'>No transfers found</h2>
        <p className='mt-1 text-sm text-muted'>
          Try changing your filters to see more transfers.
        </p>
      </div>
    );
  }

  return (
    <ul className='space-y-3'>
      {transfers.map((transfer) => {
        const player = playerById.get(transfer.player.id);

        return (
          <li key={transfer.id}>
            <TransferCard
              transfer={transfer}
              seasonLabel={seasonLabels.get(transfer.seasonId) ?? `Season ${transfer.seasonId}`}
              clubImages={clubImages}
              playerImages={playerImages}
              countryImages={countryImages}
              player={player}
              countryName={
                player ? countryNames.get(player.countryId) : undefined
              }
            />
          </li>
        );
      })}
    </ul>
  );
};

export default TransferList;
