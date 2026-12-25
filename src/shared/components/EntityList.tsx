import type { EntityArr } from '@/types/entity';
import type { ReactNode } from 'react';

interface EntityListProps {
  entityName: string;
  entityArr: EntityArr;
  isLoading: boolean;
  isError: boolean;
  children: ReactNode;
}

const EntityList = ({
  entityName,
  entityArr,
  isLoading,
  isError,
  children,
}: EntityListProps) => {
  if (isLoading) return <p>Loading...</p>;

  if (isError) {
    return (
      <p className='text-danger'>
        There was an error while loading the {entityName.toLowerCase()}
      </p>
    );
  }

  if (!entityArr?.length)
    return (
      <div className='rounded-xl border border-border bg-surface px-6 py-10 text-center'>
        <p className='font-medium'>No {entityName.toLowerCase()} found</p>
        <p className='mt-1 text-sm text-muted'>
          Try changing your search or filters.
        </p>
      </div>
    );

  return (
    <section>
      <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
        {children}
      </ul>
    </section>
  );
};

export default EntityList;
