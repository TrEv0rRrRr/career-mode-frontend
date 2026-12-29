
import type { NationalTeam } from '@/entities/national-team.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import type { EntityListProps } from '@/types/entity.ts';
import NationalTeamElement from './NationalTeamElement.tsx';

type NationalTeamListProps = EntityListProps & {
  nationalTeams: NationalTeam[] | undefined;
};

const NationalTeamList = ({
  nationalTeams,
  isLoading,
  isError,
  entityName,
}: NationalTeamListProps) => (
  <EntityList
    entityName={entityName}
    entityArr={nationalTeams}
    isLoading={isLoading}
    isError={isError}
  >
    <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
      {nationalTeams?.map((nationalTeam) => (
        <li
          key={nationalTeam.id}
          className='cursor-pointer transition-colors hover:bg-elevated'
        >
          <NationalTeamElement nationalTeam={nationalTeam} />
        </li>
      ))}
    </ul>
  </EntityList>
);

export default NationalTeamList;