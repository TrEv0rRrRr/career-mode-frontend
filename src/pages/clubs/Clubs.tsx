import ClubsList from '@/components/clubs-page/components/ClubsList';
import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { useCompetitions } from '@/hooks/entities/competition/useCompetitions.ts';
import EntityPage from '@/shared/pages/EntityPage.tsx';
import FiltersSection from '@/shared/ui/FiltersSection';
import NameInput from '@/shared/ui/form-ui/inputs/NameInput';
import { ResultsSection } from '@/shared/ui/ResultsSection';
import { CompetitionType } from '@/types/enums.ts';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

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

  const { control, register, reset } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
      league: '',
    },
  });

  const entityName = 'Clubs';

  const name = useWatch({ control, name: 'name' });
  const league = useWatch({ control, name: 'league' });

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
    <EntityPage entityName={entityName}>
      {/* Filters */}
      <FiltersSection
        hasFilters={hasFilters}
        reset={reset}
        className='grid grid-cols-1 gap-3 md:grid-cols-2'
      >
        {/* Name */}
        <NameInput register={register} placeholderEntity={entityName} />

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
      </FiltersSection>

      {/* Results */}
      <ResultsSection
        pageTitle={entityName}
        filteredArr={filteredClubs}
        isLoading={isLoading}
        isError={isError}
      >
        <ClubsList
          entityName={entityName}
          clubs={filteredClubs}
          isError={isError}
          isLoading={isLoading}
        />
      </ResultsSection>
    </EntityPage>
  );
};

export default Clubs;
