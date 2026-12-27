import CompetitionsList from '@/components/competitions-page/components/CompetitionsList.tsx';
import { useCompetitions } from '@/hooks/entities/competition/useCompetitions.ts';
import EntityPage from '@/shared/pages/EntityPage.tsx';
import FiltersSection from '@/shared/ui/FiltersSection.tsx';
import NameInput from '@/shared/ui/form-ui/inputs/NameInput';
import { ResultsSection } from '@/shared/ui/ResultsSection.tsx';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

const searchSchema = z.object({
  name: z.string(),
});

type SearchForm = z.infer<typeof searchSchema>;

const Competitions = () => {
  const { data: competitions, isLoading, isError } = useCompetitions();

  const { control, register, reset } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
    },
  });

  const entityName = 'Competitions';

  const name = useWatch({ control, name: 'name' });

  const normalizedName = name.toLowerCase().trim();

  const filteredCompetitions = competitions?.filter((c) =>
    c.name.toLocaleLowerCase().includes(normalizedName),
  );

  const hasFilters = name.trim() !== '';

  return (
    <EntityPage entityName={entityName}>
      {/* Filters */}
      <FiltersSection
        hasFilters={hasFilters}
        reset={reset}
        className='grid grid-cols-1'
      >
        {/* Name */}
        <NameInput register={register} placeholderEntity={entityName} />
      </FiltersSection>

      {/* Results */}
      <ResultsSection
        pageTitle={entityName}
        filteredArr={filteredCompetitions}
        isLoading={isLoading}
        isError={isError}
      >
        <CompetitionsList
          entityName={entityName}
          competitions={filteredCompetitions}
          isError={isError}
          isLoading={isLoading}
        />
      </ResultsSection>
    </EntityPage>
  );
};

export default Competitions;
