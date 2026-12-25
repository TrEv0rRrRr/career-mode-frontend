import type { Manager } from '@/entities/manager.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import type { EntityListProps } from '@/types/entity.ts';
import { ManagerElement } from './ManagerElement.tsx';

type ManagersListProps = EntityListProps & {
  managers: Manager[] | undefined;
};

const ManagersList = ({
  managers,
  isLoading,
  isError,
  entityName,
}: ManagersListProps) => {
  return (
    <EntityList
      entityName={entityName}
      entityArr={managers}
      isLoading={isLoading}
      isError={isError}
    >
      <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
        {managers?.map((manager) => (
          <li
            key={manager.id}
            className='cursor-pointer transition-colors hover:bg-elevated'
          >
            <ManagerElement manager={manager} />
          </li>
        ))}
      </ul>
    </EntityList>
  );
};

export default ManagersList;
