import type { Image } from '@/entities/image.ts';
import type { Player } from '@/entities/player.ts';
import TransferList from '@/components/transfers-page/components/TransferList.tsx';
import type { TransferRecord } from '@/components/transfers-page/shared/transfer-record.ts';
import OfficeSectionHeading from '../shared/OfficeSectionHeading.tsx';
import { ArrowLeftRight } from 'lucide-react';
import { Link } from 'react-router';

interface OfficeTransfersSectionProps {
  transfers: TransferRecord[];
  playerById: Map<number, Player>;
  clubImages: Image[] | undefined;
  playerImages: Image[] | undefined;
}

const OfficeTransfersSection = ({
  transfers,
  playerById,
  clubImages,
  playerImages,
}: OfficeTransfersSectionProps) => (
  <section aria-labelledby='club-transfers-heading'>
    <OfficeSectionHeading
      titleId='club-transfers-heading'
      eyebrow='Squad movement'
      title="Your club's transfers"
      trailing={
        <div className='flex items-center gap-3'>
          <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
            {transfers.length} transfers
          </span>
          <Link
            to='/transfers'
            className='inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline'
          >
            <ArrowLeftRight size={14} aria-hidden='true' />
            Global transfer history
          </Link>
        </div>
      }
    />
    <TransferList
      transfers={transfers.slice(0, 5)}
      playerById={playerById}
      clubImages={clubImages}
      playerImages={playerImages}
    />
  </section>
);

export default OfficeTransfersSection;
