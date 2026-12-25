import type { Manager } from '@/entities/manager.ts';
import { ManagerElement } from './ManagerElement.tsx';

interface ManagersListProps {
  managers: Manager[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const ManagersList = ({ managers, isLoading, isError }: ManagersListProps) => {
  if (isLoading) return <p>Loading...</p>;

  if (isError) {
    return (
      <p className='text-danger'>
        There was an error while loading the players
      </p>
    );
  }

  if (!managers?.length)
    return (
      <div className='rounded-xl border border-border bg-surface px-6 py-10 text-center'>
        <p className='font-medium'>No managers found</p>
        <p className='mt-1 text-sm text-muted'>
          Try changing your search or filters.
        </p>
      </div>
    );

  return (
    <section>
      <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
        {managers.map((manager) => (
          <li
            key={manager.id}
            className='cursor-pointer transition-colors hover:bg-elevated'
          >
            <ManagerElement manager={manager} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ManagersList;
