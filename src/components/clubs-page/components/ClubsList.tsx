import type { Club } from '@/entities/club.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import type { EntityListProps } from '@/types/entity.ts';
import ClubElement from './ClubElement.tsx';

type ClubsListProps = EntityListProps & {
  clubs: Club[] | undefined;
};

const ClubsList = ({
  clubs,
  isLoading,
  isError,
  entityName,
}: ClubsListProps) => {
  return (
    <EntityList
      entityName={entityName}
      entityArr={clubs}
      isLoading={isLoading}
      isError={isError}
    >
      {clubs?.map((club) => (
        <li
          key={club.id}
          className='cursor-pointer transition-colors hover:bg-elevated'
        >
          <ClubElement club={club} />
        </li>
      ))}
    </EntityList>
  );
};

export default ClubsList;
