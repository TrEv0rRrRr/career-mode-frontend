import {
  TRANSFER_TYPE_COLORS,
  TRANSFER_TYPE_LABELS,
} from '@/constants/transfer-type.constants.ts';
import type { Image } from '@/entities/image.ts';
import { determineOverallTextColor } from '@/helpers/determineOverallTextColor.ts';
import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import playerPlaceholder from '@/images/placeholders/player.png';
import { TransferType } from '@/types/enums.ts';
import { ArrowRight, ArrowRightLeft } from 'lucide-react';
import type { TransferRecord } from './transfer-record.ts';

interface TransferCardProps {
  transfer: TransferRecord;
  clubImages: Image[] | undefined;
  playerImages: Image[] | undefined;
  countryImages: Image[] | undefined;
  player:
    | {
        overall: number;
        birthDate: string;
        countryId: number;
      }
    | undefined;
  countryName: string | undefined;
}

const getPlayerAge = (birthDate: string | undefined, transferDate: Date) => {
  if (!birthDate) return '—';

  const birth = new Date(birthDate);
  let age = transferDate.getFullYear() - birth.getFullYear();
  const hasHadBirthday =
    transferDate.getMonth() > birth.getMonth() ||
    (transferDate.getMonth() === birth.getMonth() &&
      transferDate.getDate() >= birth.getDate());

  if (!hasHadBirthday) age -= 1;
  return age >= 0 ? String(age) : '—';
};

const formatTransferFee = (fee: number) => {
  if (fee === 0) return 'Free';

  return new Intl.NumberFormat('en', {
    style: 'currency',
    currency: 'EUR',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(fee);
};

const TransferCard = ({
  transfer,
  clubImages,
  playerImages,
  countryImages,
  player,
  countryName,
}: TransferCardProps) => {
  const fromClubImage =
    transfer.fromClub?.id != null
      ? getEntityImage(clubImages, transfer.fromClub.id)
      : undefined;
  const toClubImage =
    transfer.toClub?.id != null
      ? getEntityImage(clubImages, transfer.toClub.id)
      : undefined;
  const playerImage = getEntityImage(playerImages, transfer.player.id);
  const countryImage = player
    ? getEntityImage(countryImages, player.countryId)
    : undefined;
  const transferDate = new Date(transfer.date);
  const isLoan = transfer.type === TransferType.LOAN;
  const transferColor = TRANSFER_TYPE_COLORS[transfer.type];

  return (
    <article className='grid gap-5 rounded-xl border border-border bg-surface p-4 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-center'>
      <div className='flex min-w-0 items-center justify-center gap-3 sm:gap-5'>
        <div className='flex min-w-0 flex-1 flex-col items-center gap-2 text-center'>
          <div
            className={`flex size-16 items-center justify-center overflow-hidden rounded-full sm:size-20 ${transfer.fromClub?.name ? '' : 'border border-border bg-white p-2'}`}
          >
            {fromClubImage ? (
              <img
                src={fromClubImage.url}
                alt=''
                className='size-full object-contain'
              />
            ) : (
              <span className='text-center text-[10px] font-semibold text-muted'>
                {transfer.fromClub?.name ?? 'Free agent'}
              </span>
            )}
          </div>
          <span className='max-w-full truncate text-xs font-medium text-foreground'>
            {transfer.fromClub?.name ?? 'Free agent'}
          </span>
        </div>

        <div
          className='flex shrink-0 flex-col items-center gap-2'
          style={{ color: transferColor }}
        >
          {isLoan ? (
            <ArrowRightLeft size={24} aria-hidden='true' />
          ) : (
            <ArrowRight size={24} aria-hidden='true' />
          )}
          <span
            className='rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase'
            style={{
              color: transferColor,
              backgroundColor: `${transferColor}1A`,
            }}
          >
            {TRANSFER_TYPE_LABELS[transfer.type]}
          </span>
        </div>

        <div className='flex min-w-0 flex-1 flex-col items-center gap-2 text-center'>
          <div
            className={`flex size-16 items-center justify-center overflow-hidden sm:size-20 ${transfer.toClub?.name ? '' : 'border border-border bg-white p-2'}`}
          >
            {toClubImage ? (
              <img
                src={toClubImage.url}
                alt=''
                className='size-full object-contain'
              />
            ) : (
              <span className='text-center text-[10px] font-semibold text-muted'>
                {transfer.toClub?.name ?? 'Unknown club'}
              </span>
            )}
          </div>
          <span className='max-w-full truncate text-xs font-medium text-foreground'>
            {transfer.toClub?.name ?? 'Unknown club'}
          </span>
        </div>
      </div>

      <div className='flex min-w-0 items-center gap-4 border-t border-border pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0'>
        <div className='flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-elevated sm:size-24'>
          <img
            src={transfer.player.face ?? playerImage?.url ?? playerPlaceholder}
            alt={`${transfer.player.name} portrait`}
            className='size-full object-cover'
          />
        </div>

        <div className='min-w-0 flex-1'>
          <div className='flex flex-wrap items-center justify-between gap-2'>
            <h3 className='truncate text-base font-semibold text-foreground sm:text-lg'>
              {transfer.player.name}
            </h3>
            <span className='text-xs text-muted'>
              {formatDate(transferDate)}
            </span>
          </div>
          <div className='mt-1 flex items-center gap-2 text-xs text-muted'>
            {countryImage && (
              <img
                src={countryImage.url}
                alt=''
                className='size-4 rounded-full object-cover'
              />
            )}
            <span className='truncate'>
              {countryName ?? transfer.player.nationality}
            </span>
            <span className='size-1 shrink-0 rounded-full bg-border' />
            <span>{transfer.seasonCode}</span>
          </div>

          <dl className='mt-4 grid grid-cols-3 gap-2'>
            <div>
              <dt className='text-[10px] font-semibold uppercase tracking-wide text-muted'>
                Overall
              </dt>
              <dd
                style={
                  player
                    ? { color: determineOverallTextColor(player.overall) }
                    : undefined
                }
                className='mt-0.5 text-sm font-bold tabular-nums text-foreground'
              >
                {player?.overall ?? '—'}
              </dd>
            </div>
            <div>
              <dt className='text-[10px] font-semibold uppercase tracking-wide text-muted'>
                Age
              </dt>
              <dd className='mt-0.5 text-sm font-semibold tabular-nums text-foreground'>
                {getPlayerAge(player?.birthDate, transferDate)}
              </dd>
            </div>
            <div>
              <dt className='text-[10px] font-semibold uppercase tracking-wide text-muted'>
                Fee
              </dt>
              <dd className='mt-0.5 truncate text-sm font-semibold text-foreground'>
                {formatTransferFee(transfer.fee)}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
};

export default TransferCard;
