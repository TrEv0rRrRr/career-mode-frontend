import PlayersList from '@/components/players-page/components/PlayersList.tsx';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import type { PreferredFoot } from '@/types/enums.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { Search } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import ClearFilters from './ui/ClearFilters.tsx';

type PlayerFilters = {
  name: string;
  country: string;
  preferredFoot: PreferredFoot | '';
  overall: {
    order: 'asc' | 'desc' | 'range' | '';
    min: number | undefined;
    max: number | undefined;
  };
  weight: {
    order: 'asc' | 'desc' | 'range' | '';
    min: number | undefined;
    max: number | undefined;
  };
  height: {
    order: 'asc' | 'desc' | 'range' | '';
    min: number | undefined;
    max: number | undefined;
  };
};

const searchSchema = z.object({
  name: z.string(),
});

type SearchForm = z.infer<typeof searchSchema>;

const Players = () => {
  const { data: players, isLoading, isError } = usePlayers();

  const { register, watch, reset } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
    },
  });

  const name = watch('name');

  const normalizedName = name.trim().toLowerCase();

  const filteredPlayers = players?.filter((p) =>
    p.name.toLowerCase().includes(normalizedName),
  );

  const hasFilters = name.trim() !== '';

  return (
    <div className='flex flex-col gap-8'>
      {/* Header */}
      <div>
        <h1 className='text-2xl font-semibold'>Players</h1>
        <p className='mt-1 text-sm text-muted'>
          Browse and search through all available players.
        </p>
      </div>

      {/* Filters */}
      <section className='rounded-xl border border-border bg-surface p-4'>
        <ClearFilters hasFilters={hasFilters} reset={reset} />

        <div className='relative'>
          <Search
            size={17}
            className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted'
          />

          <input
            {...register('name')}
            type='text'
            placeholder='Search by player name...'
            className='h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
          />
        </div>
      </section>

      <div className='flex flex-col gap-4'>
        <div className='flex items-center justify-between'>
          <h2 className='text-lg font-semibold'>All Players</h2>

          {!isLoading && !isError && (
            <span className='rounded-full bg-elevated px-2.5 py-1 text-xs font-medium text-muted'>
              {filteredPlayers?.length ?? 0}
            </span>
          )}
        </div>

        <PlayersList
          players={filteredPlayers}
          isLoading={isLoading}
          isError={isError}
        />
      </div>
    </div>
  );
};

export default Players;
