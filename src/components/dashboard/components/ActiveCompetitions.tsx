import { useCompetitionEditions } from '@/hooks/entities/competition-edition/useCompetitionEditions.ts';
import { ChevronRight, Trophy } from 'lucide-react';
import { useState } from 'react';

const ActiveCompetitions = () => {
  const { data: activeEditions, isLoading, isError } = useCompetitionEditions();

  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleClick = (id: number) => {
    setSelectedId(id);
  };

  return (
    <section className='flex flex-col overflow-hidden rounded-xl border border-border bg-surface'>
      <div className='flex items-center justify-between border-b border-border px-5 py-4'>
        <div>
          <h2 className='text-lg font-semibold'>Active competitions</h2>
          <p className='text-sm text-muted'>
            Competitions from the current season
          </p>
        </div>

        <Trophy size={20} className='text-primary' />
      </div>

      {isLoading && (
        <div className='px-5 py-8 text-center text-sm text-muted'>
          Loading competitions...
        </div>
      )}

      {isError && (
        <div className='px-5 py-8 text-center text-sm text-danger'>
          There was an error while loading the active competitions.
        </div>
      )}

      {!isLoading && !isError && (
        <ul className='divide-y divide-border'>
          {activeEditions?.map((edition) => (
            <li
              key={edition.id}
              onClick={() => handleClick(edition.id)}
              className='group flex cursor-pointer items-center gap-4 px-5 py-3 transition-colors hover:bg-elevated'
              title={edition.competition.name}
            >
              <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-1.5'>
                <img
                  src={edition.competition.logo ?? ''}
                  alt={edition.competition.name}
                  className='h-full w-full object-contain'
                />
              </div>

              <div className='min-w-0 flex-1'>
                <p className='truncate text-sm font-medium text-foreground'>
                  {edition.competition.name}
                </p>

                <p className='text-xs text-muted'>
                  {edition.competition.format.replaceAll('_', ' ')}
                </p>
              </div>

              <ChevronRight
                size={17}
                className='text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-foreground'
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default ActiveCompetitions;
