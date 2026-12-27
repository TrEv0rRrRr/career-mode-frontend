import ManagersList from '@/components/managers-page/components/ManagersList.tsx';
import { useManagers } from '@/hooks/entities/manager/useManagers.ts';
import EntityPage from '@/shared/pages/EntityPage.tsx';
import FiltersSection from '@/shared/ui/FiltersSection';
import NameInput from '@/shared/ui/form-ui/inputs/NameInput';
import { ResultsSection } from '@/shared/ui/ResultsSection';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

const searchSchema = z.object({
  name: z.string(),
});

export type SearchForm = z.infer<typeof searchSchema>;

const Managers = () => {
  const { data: managers, isLoading, isError } = useManagers();

  const { control, register, reset } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
    },
  });

  const entityName = 'Managers';

  const name = useWatch({ control, name: 'name' });

  const normalizedName = name.toLowerCase().trim();

  const filteredManagers = managers?.filter((m) =>
    m.name.toLocaleLowerCase().includes(normalizedName),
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
        filteredArr={filteredManagers}
        isLoading={isLoading}
        isError={isError}
      >
        <ManagersList
          entityName={entityName}
          managers={filteredManagers}
          isLoading={isLoading}
          isError={isError}
        />
      </ResultsSection>
    </EntityPage>
  );
};

export default Managers;
