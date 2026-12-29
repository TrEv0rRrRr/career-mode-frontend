import CompetitionsList from '@/components/competitions-page/components/CompetitionsList.tsx';
import { getCompetitionFormatLabel } from '@/helpers/getCompetitionFormatLabel.ts';
import { useCompetitions } from '@/hooks/entities/competition/useCompetitions.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import EntityPage from '@/shared/pages/EntityPage.tsx';
import FiltersSection from '@/shared/ui/FiltersSection.tsx';
import NameInput from '@/shared/ui/form-ui/inputs/NameInput';
import SelectInput from '@/shared/ui/form-ui/inputs/SelectInput.tsx';
import { ResultsSection } from '@/shared/ui/ResultsSection.tsx';
import { CompetitionFormat } from '@/types/enums.ts';
import { useForm, useWatch } from 'react-hook-form';

type CompetitionsFilter = {
  name: string;
  country: string;
  format: CompetitionFormat | '';
};

const formats = [
  CompetitionFormat.LEAGUE,
  CompetitionFormat.SUPER_CUP,
  CompetitionFormat.GROUPS_AND_KNOCKOUT,
  CompetitionFormat.KNOCKOUT,
];

const Competitions = () => {
  const { countriesQuery } = useCountries();

  const countries = countriesQuery.data;

  const { data: competitions, isLoading, isError } = useCompetitions();

  const { control, register, reset } = useForm<CompetitionsFilter>({
    defaultValues: {
      name: '',
      country: '',
      format: '',
    },
  });

  const finalCountries = countries?.slice(0, 5);

  const entityName = 'Competitions';

  const name = useWatch({ control, name: 'name' });

  const country = useWatch({ control, name: 'country' });

  const format = useWatch({ control, name: 'format' });

  const normalizedName = name.toLowerCase().trim();

  const filteredCompetitions = competitions?.filter((c) => {
    const matchesName = c.name.toLocaleLowerCase().includes(normalizedName);
    const matchesCountry = !country || String(c.countryId) === country;
    const matchesFormat = !format || c.format === format;

    return matchesName && matchesCountry && matchesFormat;
  });

  const hasFilters = name.trim() !== '' || country !== '' || format !== '';

  return (
    <EntityPage entityName={entityName}>
      {/* Filters */}
      <FiltersSection
        hasFilters={hasFilters}
        reset={reset}
        className='grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3'
      >
        {/* Name */}
        <NameInput register={register} placeholderEntity={entityName} />

        {/* Format */}
        <SelectInput
          register={register}
          defOption='Any format'
          registerId='format'
        >
          {formats.map((f, index) => (
            <option value={f} key={index}>
              {getCompetitionFormatLabel(f)}
            </option>
          ))}
        </SelectInput>

        {/* Country */}
        <SelectInput
          register={register}
          defOption='All countries'
          registerId='country'
        >
          {finalCountries?.map((item) => (
            <option key={item.id} value={String(item.id)}>
              {item.name}
            </option>
          ))}
        </SelectInput>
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
