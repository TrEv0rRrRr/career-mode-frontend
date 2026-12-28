import ManagersList from '@/components/managers-page/components/ManagersList.tsx';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useManagers } from '@/hooks/entities/manager/useManagers.ts';
import EntityPage from '@/shared/pages/EntityPage.tsx';
import FiltersSection from '@/shared/ui/FiltersSection';
import NameInput from '@/shared/ui/form-ui/inputs/NameInput';
import SelectInput from '@/shared/ui/form-ui/inputs/SelectInput.tsx';
import { ResultsSection } from '@/shared/ui/ResultsSection';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, useWatch } from 'react-hook-form';
import { z } from 'zod';

const searchSchema = z.object({
  name: z.string(),
  country: z.string(),
});

export type SearchForm = z.infer<typeof searchSchema>;

const Managers = () => {
  const { data: managers, isLoading, isError } = useManagers();

  const { countriesQuery } = useCountries();

  const countries = countriesQuery.data;

  const { control, register, reset } = useForm<SearchForm>({
    resolver: zodResolver(searchSchema),
    defaultValues: {
      name: '',
      country: '',
    },
  });

  const entityName = 'Managers';

  const name = useWatch({ control, name: 'name' });
  const country = useWatch({ control, name: 'country' });

  const normalizedName = name.toLowerCase().trim();

  const filteredManagers = managers?.filter((m) => {
    const matchesName = m.name.toLocaleLowerCase().includes(normalizedName);
    const matchesCountry = !country || String(m.countryId) === country;

    return matchesName && matchesCountry;
  });

  const hasFilters = name.trim() !== '' || country !== '';

  return (
    <EntityPage entityName={entityName}>
      {/* Filters */}
      <FiltersSection
        hasFilters={hasFilters}
        reset={reset}
        className='grid grid-cols-2 gap-3'
      >
        {/* Name */}
        <NameInput register={register} placeholderEntity={entityName} />

        {/* Country */}
        <SelectInput
          register={register}
          defOption='All countries'
          registerId='country'
        >
          {countries?.map((item) => (
            <option key={item.id} value={String(item.id)}>
              {item.name}
            </option>
          ))}
        </SelectInput>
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
