import StadiumsList from '@/components/stadiums-page/components/StadiumsList.tsx';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useStadiums } from '@/hooks/entities/stadium/useStadiums.ts';
import EntityPage from '@/shared/pages/EntityPage.tsx';
import FiltersSection from '@/shared/ui/FiltersSection.tsx';
import NameInput from '@/shared/ui/form-ui/inputs/NameInput.tsx';
import SelectInput from '@/shared/ui/form-ui/inputs/SelectInput.tsx';
import { ResultsSection } from '@/shared/ui/ResultsSection.tsx';
import { useForm, useWatch } from 'react-hook-form';

type CapacityFilterMode = '' | 'asc' | 'desc' | 'range';

type StadiumFilters = {
  name: string;
  country: string;
  capacity: {
    mode: CapacityFilterMode;
    min: number | undefined;
    max: number | undefined;
  };
};

const Stadiums = () => {
  const { data: stadiums, isLoading, isError } = useStadiums();
  const { countriesQuery } = useCountries();

  const { control, register, reset } = useForm<StadiumFilters>({
    defaultValues: {
      name: '',
      country: '',
      capacity: {
        mode: '',
        min: undefined,
        max: undefined,
      },
    },
  });

  const entityName = 'Stadiums';
  const name = useWatch({ control, name: 'name' });
  const country = useWatch({ control, name: 'country' });
  const capacity = useWatch({ control, name: 'capacity' });
  const normalizedName = name.toLowerCase().trim();

  const min =
    typeof capacity.min === 'number' && Number.isFinite(capacity.min)
      ? capacity.min
      : undefined;
  const max =
    typeof capacity.max === 'number' && Number.isFinite(capacity.max)
      ? capacity.max
      : undefined;

  const filteredStadiums = stadiums
    ?.filter((stadium) => {
      const matchesName = stadium.name.toLowerCase().includes(normalizedName);
      const matchesCountry =
        !country || String(stadium.countryId) === country;
      const matchesCapacity =
        capacity.mode !== 'range' ||
        ((min === undefined || stadium.capacity >= min) &&
          (max === undefined || stadium.capacity <= max));

      return matchesName && matchesCountry && matchesCapacity;
    })
    .sort((first, second) => {
      if (capacity.mode === 'desc') return second.capacity - first.capacity;
      if (capacity.mode === 'asc') return first.capacity - second.capacity;
      return 0;
    });

  const hasFilters =
    name.trim() !== '' || country !== '' || capacity.mode !== '';

  return (
    <EntityPage entityName={entityName}>
      <FiltersSection
        hasFilters={hasFilters}
        reset={reset}
        className='grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3'
      >
        <NameInput register={register} placeholderEntity={entityName} />

        <SelectInput
          register={register}
          defOption='All countries'
          registerId='country'
        >
          {countriesQuery.data?.map((item) => (
            <option key={item.id} value={String(item.id)}>
              {item.name}
            </option>
          ))}
        </SelectInput>

        <SelectInput
          register={register}
          defOption='Any seating capacity'
          registerId='capacity.mode'
        >
          <option value='desc'>Most seats first</option>
          <option value='asc'>Fewest seats first</option>
          <option value='range'>Seat range</option>
        </SelectInput>

        {capacity.mode === 'range' && (
          <>
            <input
              {...register('capacity.min', { valueAsNumber: true })}
              type='number'
              min='0'
              step='1'
              placeholder='Minimum seats'
              aria-label='Minimum seats'
              className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
            />
            <input
              {...register('capacity.max', { valueAsNumber: true })}
              type='number'
              min='0'
              step='1'
              placeholder='Maximum seats'
              aria-label='Maximum seats'
              className='h-10 w-full rounded-lg border border-border bg-background px-3 text-sm outline-none placeholder:text-muted focus:border-primary'
            />
          </>
        )}
      </FiltersSection>

      <ResultsSection
        pageTitle={entityName}
        filteredArr={filteredStadiums}
        isLoading={isLoading}
        isError={isError}
      >
        <StadiumsList
          entityName={entityName}
          stadiums={filteredStadiums}
          isError={isError}
          isLoading={isLoading}
        />
      </ResultsSection>
    </EntityPage>
  );
};

export default Stadiums;
