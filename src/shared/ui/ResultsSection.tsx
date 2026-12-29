import type { Club } from '@/entities/club.ts';
import type { Competition } from '@/entities/competitions/competition.ts';
import type { Manager } from '@/entities/manager.ts';
import type { NationalTeam } from '@/entities/national-team.ts';
import type { Player } from '@/entities/player.ts';
import type { Stadium } from '@/entities/stadium.ts';
import type { ReactNode } from 'react';

type FilteredArr =
  | Club[]
  | NationalTeam[]
  | Player[]
  | Manager[]
  | Competition[]
  | Stadium[]
  | undefined;

interface ResultsSectionProps {
  pageTitle: string;
  filteredArr: FilteredArr;
  isLoading: boolean;
  isError: boolean;
  children: ReactNode;
}

export const ResultsSection = ({
  pageTitle,
  filteredArr,
  isLoading,
  isError,
  children,
}: ResultsSectionProps) => {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center justify-between'>
        <h2 className='text-lg font-semibold'>All {pageTitle}</h2>

        {!isLoading && !isError && (
          <span className='rounded-full bg-elevated px-2.5 py-1 text-xs font-medium text-muted'>
            {filteredArr?.length ?? 0}
          </span>
        )}
      </div>

      {children}
    </div>
  );
};
