import type { Club } from '@/entities/club.ts';
import type { Competition } from '@/entities/competitions/competition.ts';
import type { Player } from '@/entities/player.ts';
import type { LucideIcon } from 'lucide-react';

interface SeasonCountCardDataProps {
  icon: LucideIcon;
  data: Competition[] | Club[] | Player[] | undefined;
  text: string;
}

const SeasonCountCardData = ({
  icon: Icon,
  data,
  text,
}: SeasonCountCardDataProps) => {
  return (
    <div className='flex min-w-0 flex-1 items-center gap-4'>
      <div className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10'>
        <Icon size={21} className='text-primary' />
      </div>

      <div className='flex flex-col'>
        <span className='font-mono text-2xl font-semibold text-foreground'>
          {data?.length ?? '--'}
        </span>
        <span className='text-sm text-muted'>{text}</span>
      </div>
    </div>
  );
};

export default SeasonCountCardData;
