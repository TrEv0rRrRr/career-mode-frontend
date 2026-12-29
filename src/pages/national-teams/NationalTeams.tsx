import NationalTeamList from '@/components/national-teams-page/components/NationalTeamList.tsx';
import { useNationalTeams } from '@/hooks/entities/national-team/useNationalTeams.ts';
import EntityPage from '@/shared/pages/EntityPage.tsx';
import FiltersSection from '@/shared/ui/FiltersSection.tsx';
import NameInput from '@/shared/ui/form-ui/inputs/NameInput.tsx';
import SelectInput from '@/shared/ui/form-ui/inputs/SelectInput.tsx';
import { ResultsSection } from '@/shared/ui/ResultsSection.tsx';
import { Confederation } from '@/types/enums.ts';
import { useForm, useWatch } from 'react-hook-form';

type NationalTeamFilters = {
  name: string;
  confederation: Confederation | '';
};

const confederations = [
  Confederation.CONMEBOL,
  Confederation.UEFA,
  Confederation.CONCACAF,
  Confederation.AFC,
  Confederation.CAF,
  Confederation.OFC,
];

const NationalTeams = () => {
  const { data: nationalTeams, isLoading, isError } = useNationalTeams();

  const { control, register, reset } = useForm<NationalTeamFilters>({
    defaultValues: {
      name: '',
      confederation: '',
    },
  });

  const entityName = 'National Teams';
  const name = useWatch({ control, name: 'name' });
  const confederation = useWatch({ control, name: 'confederation' });

  const normalizedName = name.toLowerCase().trim();

  const filteredNationalTeams = nationalTeams?.filter((nationalTeam) => {
    const matchesName = nationalTeam.name
      .toLowerCase()
      .includes(normalizedName);
    const matchesConfederation =
      !confederation || nationalTeam.confederation === confederation;

    return matchesName && matchesConfederation;
  });

  const hasFilters = name.trim() !== '' || confederation !== '';

  return (
    <EntityPage entityName={entityName}>
      <FiltersSection
        hasFilters={hasFilters}
        reset={reset}
        className='grid grid-cols-2 gap-3'
      >
        <NameInput register={register} placeholderEntity={entityName} />

        <SelectInput
          register={register}
          defOption='All confederations'
          registerId='confederation'
        >
          {confederations?.map((conf, index) => (
            <option value={conf} key={index}>
              {conf}
            </option>
          ))}
        </SelectInput>
      </FiltersSection>

      <ResultsSection
        pageTitle={entityName}
        filteredArr={filteredNationalTeams}
        isLoading={isLoading}
        isError={isError}
      >
        <NationalTeamList
          entityName={entityName}
          nationalTeams={filteredNationalTeams}
          isError={isError}
          isLoading={isLoading}
        />
      </ResultsSection>
    </EntityPage>
  );
};

export default NationalTeams;
