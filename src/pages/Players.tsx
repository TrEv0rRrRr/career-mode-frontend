import PlayersList from '@/components/players-page/components/PlayersList.tsx';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import { PreferredFoot } from '@/types/enums.ts';
import { Search } from 'lucide-react';
import { useForm } from 'react-hook-form';
import ClearFilters from '../shared-ui/ClearFilters.tsx';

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

const Players = () => {
  const { data: players, isLoading, isError } = usePlayers();
  const { data: countries } = useCountries();

  const { register, watch, reset } = useForm<PlayerFilters>({
    defaultValues: {
      name: '',
      country: '',
      preferredFoot: '',
      overall: { order: '', min: undefined, max: undefined },
      weight: { order: '', min: undefined, max: undefined },
      height: { order: '', min: undefined, max: undefined },
    },
  });

  const name = watch('name');
  const country = watch('country');
  const preferredFoot = watch('preferredFoot');
  const overall = watch('overall');
  const weight = watch('weight');
  const height = watch('height');

  const normalizedName = name.trim().toLowerCase();

  const filteredPlayers = players
    ?.filter((player) => {
      const matchesName = player.name.toLowerCase().includes(normalizedName);
      const matchesCountry = !country || String(player.countryId) === country;
      const matchesFoot =
        !preferredFoot || player.preferredFoot === preferredFoot;

      const matchesRange = (value: number, range: PlayerFilters['overall']) => {
        if (range.order !== 'range') return true;

        const matchesMin =
          range.min === undefined ||
          Number.isNaN(range.min) ||
          value >= range.min;

        const matchesMax =
          range.max === undefined ||
          Number.isNaN(range.max) ||
          value <= range.max;
        return matchesMin && matchesMax;
      };

      return (
        matchesName &&
        matchesCountry &&
        matchesFoot &&
        matchesRange(player.overall, overall) &&
        matchesRange(player.weight, weight) &&
        matchesRange(player.height, height)
      );
    })
    .sort((a, b) => {
      const compareByOrder = (
        order: PlayerFilters['overall']['order'],
        first: number,
        second: number,
      ) => {
        if (order === 'asc') return first - second;
        if (order === 'desc') return second - first;
        return 0;
      };

      return (
        compareByOrder(overall.order, a.overall, b.overall) ||
        compareByOrder(weight.order, a.weight, b.weight) ||
        compareByOrder(height.order, a.height, b.height)
      );
    });

  const hasFilters =
    name.trim() !== '' ||
    country !== '' ||
    preferredFoot !== '' ||
    overall.order !== '' ||
    weight.order !== '' ||
    height.order !== '';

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

        <div className='grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3'>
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

          <select
            {...register('country')}
            className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary'
          >
            <option value=''>All countries</option>
            {countries?.map((item) => (
              <option key={item.id} value={String(item.id)}>
                {item.name}
              </option>
            ))}
          </select>

          <select
            {...register('preferredFoot')}
            className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary'
          >
            <option value=''>Any preferred foot</option>
            <option value={PreferredFoot.RIGHT}>Right foot</option>
            <option value={PreferredFoot.LEFT}>Left foot</option>
          </select>

          <div className='grid grid-cols-2 gap-2'>
            <select
              {...register('overall.order')}
              className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary'
            >
              <option value=''>Overall</option>
              <option value='desc'>Highest overall</option>
              <option value='asc'>Lowest overall</option>
              <option value='range'>Overall range</option>
            </select>
            {overall.order === 'range' && (
              <>
                <input
                  {...register('overall.min', { valueAsNumber: true })}
                  type='number'
                  placeholder='Min overall'
                  className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
                />
                <input
                  {...register('overall.max', { valueAsNumber: true })}
                  type='number'
                  placeholder='Max overall'
                  className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
                />
              </>
            )}
          </div>

          <div className='grid grid-cols-2 gap-2'>
            <select
              {...register('weight.order')}
              className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary'
            >
              <option value=''>Weight</option>
              <option value='desc'>Highest weight</option>
              <option value='asc'>Lowest weight</option>
              <option value='range'>Weight range</option>
            </select>
            {weight.order === 'range' && (
              <>
                <input
                  {...register('weight.min', { valueAsNumber: true })}
                  type='number'
                  placeholder='Min weight'
                  className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
                />
                <input
                  {...register('weight.max', { valueAsNumber: true })}
                  type='number'
                  placeholder='Max weight'
                  className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
                />
              </>
            )}
          </div>

          <div className='grid grid-cols-2 gap-2'>
            <select
              {...register('height.order')}
              className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary'
            >
              <option value=''>Height</option>
              <option value='desc'>Highest height</option>
              <option value='asc'>Lowest height</option>
              <option value='range'>Height range</option>
            </select>
            {height.order === 'range' && (
              <>
                <input
                  {...register('height.min', { valueAsNumber: true })}
                  type='number'
                  placeholder='Min height'
                  step='0.01'
                  className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
                />
                <input
                  {...register('height.max', { valueAsNumber: true })}
                  type='number'
                  placeholder='Max height'
                  step='0.01'
                  className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
                />
              </>
            )}
          </div>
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
