import type { Manager } from '@/entities/manager.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import { ManagerElement } from './ManagerElement.tsx';

interface ManagersListProps {
  managers: Manager[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const ManagersList = ({ managers, isLoading, isError }: ManagersListProps) => {
  return (
    <EntityList
      entityName='managers'
      entityArr={managers}
      isLoading={isLoading}
      isError={isError}
    >
      {managers?.map((manager) => (
        <li
          key={manager.id}
          className='cursor-pointer transition-colors hover:bg-elevated'
        >
          <ManagerElement manager={manager} />
        </li>
      ))}
    </EntityList>
  );
};

export default ManagersList;
