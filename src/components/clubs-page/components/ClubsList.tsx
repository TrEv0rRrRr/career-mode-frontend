import type { Club } from '@/entities/club.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import ClubElement from './ClubElement.tsx';

interface ClubsListProps {
  clubs: Club[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const ClubsList = ({ clubs, isLoading, isError }: ClubsListProps) => {
  return (
    <EntityList
      entityName='clubs'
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
