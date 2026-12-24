import ClubsList from '@/components/clubs-page/components/ClubsList';
import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const searchSchema = z.object({
  name: z.string(),
  league: z.number(),
});

type SearchForm = z.infer<typeof searchSchema>;

const Clubs = () => {
  const { data: clubs, isLoading, isError } = useClubs();

  const leagues = [...new Set(clubs?.map((club) => club.initialLeagueId))];

  const { register, watch, reset } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
      league: 0,
    },
  });

  const name = watch('name');
  const league = watch('league');

  const filteredClubs = clubs?.filter((club) => {
    const matchesName = club.name
      .toLowerCase()
      .includes(name.toLowerCase().trim());

    const matchesLeague = !league || club.initialLeagueId === league;

    return matchesName && matchesLeague;
  });

  const hasFilters = name.trim() !== '' || league !== 0;

  return (
    <div className='flex flex-col gap-8'>
      {/* Header */}
      <div>
        <h1 className='text-2xl font-semibold'>Clubs</h1>
        <p className='mt-1 text-sm text-muted'>
          Browse and search through all available clubs.
        </p>
      </div>

      {/* Filters */}
      <section className='rounded-xl border border-border bg-surface p-4'>
        <div className='mb-4 flex items-center justify-between'>
          <div className='flex items-center gap-2'>
            <SlidersHorizontal size={18} className='text-primary' />
            <h2 className='font-semibold'>Filters</h2>
          </div>

          {hasFilters && (
            <button
              type='button'
              onClick={() => reset()}
              className='flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground'
            >
              <X size={14} />
              Clear filters
            </button>
          )}
        </div>

        <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>
          {/* Name */}
          <div className='relative'>
            <Search
              size={17}
              className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted'
            />

            <input
              {...register('name')}
              type='text'
              placeholder='Search by club name...'
              className='h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-primary'
            />
          </div>

          {/* League */}
          <select
            {...register('league')}
            className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-primary'
          >
            <option value=''>All leagues</option>

            {leagues.map((league) => (
              <option key={league} value={league}>
                {league}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Results */}
      <div className='flex flex-col gap-4'>
        <div className='flex items-center justify-between'>
          <h2 className='text-lg font-semibold'>All Clubs</h2>

          {!isLoading && !isError && (
            <span className='rounded-full bg-elevated px-2.5 py-1 text-xs font-medium text-muted'>
              {filteredClubs?.length ?? 0}
            </span>
          )}
        </div>

        <ClubsList
          clubs={filteredClubs}
          isError={isError}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default Clubs;
