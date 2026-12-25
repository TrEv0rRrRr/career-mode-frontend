import ClubsList from '@/components/clubs-page/components/ClubsList';
import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { useCompetitions } from '@/hooks/entities/competition/useCompetitions.ts';
import { CompetitionType } from '@/types/enums.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { Search } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import ClearFilters from '../shared-ui/ClearFilters.tsx';

const searchSchema = z.object({
  name: z.string(),
  league: z.string(),
});

type SearchForm = z.infer<typeof searchSchema>;

const Clubs = () => {
  const { data: competitions } = useCompetitions(
    undefined,
    CompetitionType.LEAGUE,
  );

  const { data: clubs, isLoading, isError } = useClubs();

  const leagues = [
    ...new Set(
      competitions?.map((c) => ({
        id: c.id,
        name: c.name,
      })),
    ),
  ];

  const { register, watch, reset } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
      league: '',
    },
  });

  const name = watch('name');
  const league = watch('league');

  const normalizedName = name.toLowerCase().trim();

  const filteredClubs = clubs?.filter((club) => {
    const matchesName = club.name.toLowerCase().includes(normalizedName);

    const selectedLeague = leagues.find((item) => item.name === league);

    const matchesLeague =
      !league || club.initialLeagueId === selectedLeague?.id;

    return matchesName && matchesLeague;
  });

  const hasFilters = name.trim() !== '' || league !== '';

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
        <ClearFilters hasFilters={hasFilters} reset={reset} />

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
              <option key={league.id} value={league.name}>
                {league.name}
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
