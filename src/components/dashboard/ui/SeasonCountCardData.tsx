import type { Club } from '@/entities/club.ts';
import type { Competition } from '@/entities/competitions/competition.ts';
import type { Player } from '@/entities/player.ts';
import type { LucideIcon } from 'lucide-react';

interface SeasonCountCardDataProps {
  icon: LucideIcon;
  data: Competition[] | Club[] | Player[] | undefined;
  text: string;
};

const SeasonCountCardData = ({
  icon: Icon,
  data,
  text,
}: SeasonCountCardDataProps) => {
  return (
    <div className='flex flex-col gap-3'>
      <Icon color='#059669' />
      <div className='flex flex-col'>
        {data?.length || '--'}
        <span className='text-[.9rem] text-muted'>{text}</span>
      </div>
    </div>
  );
};

export default SeasonCountCardData;
