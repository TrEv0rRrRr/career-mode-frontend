import type { Stadium } from '@/entities/stadium.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import type { EntityListProps } from '@/types/entity.ts';
import StadiumsElement from './StadiumsElement.tsx';

type StadiumsListProps = EntityListProps & {
  stadiums: Stadium[] | undefined;
};

const StadiumsList = ({
  stadiums,
  isLoading,
  isError,
  entityName,
}: StadiumsListProps) => (
  <EntityList
    entityName={entityName}
    entityArr={stadiums}
    isLoading={isLoading}
    isError={isError}
  >
    <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
      {stadiums?.map((stadium) => (
        <li
          key={stadium.id}
          className='cursor-pointer transition-colors hover:bg-elevated'
        >
          <StadiumsElement stadium={stadium} />
        </li>
      ))}
    </ul>
  </EntityList>
);

export default StadiumsList;