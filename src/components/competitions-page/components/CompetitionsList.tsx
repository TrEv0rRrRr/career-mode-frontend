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
      <ul className='grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3'>
        {competitions?.map((competition) => (
          <li
            key={competition.id}
            className='min-w-0 cursor-pointer rounded-xl transition-transform duration-200 hover:-translate-y-0.5'
          >
            <CompetitionElement competition={competition} />
          </li>
        ))}
      </ul>
    </EntityList> 
  );
};

export default CompetitionsList;
