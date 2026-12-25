import type { Competition } from '@/entities/competitions/competition.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import type { EntityListProps } from '@/types/entity.ts';
import CompetitionElement from './CompetitionElement.tsx';

type CompetitionsListProps = EntityListProps & {
  competitions: Competition[] | undefined;
};

const CompetitionsList = ({
  competitions,
  isLoading,
  isError,
  entityName,
}: CompetitionsListProps) => {
  return (
    <EntityList
      entityName={entityName}
      entityArr={competitions}
      isLoading={isLoading}
      isError={isError}
    >
      {competitions?.map((competition) => (
        <li
          key={competition.id}
          className='cursor-pointer transition-colors hover:bg-elevated'
        >
          <CompetitionElement competition={competition} />
        </li>
      ))}
    </EntityList>
  );
};

export default CompetitionsList;
