import type { Club } from '@/entities/club.ts';
import ClubElement from './ClubElement.tsx';

interface ClubsListProps {
  clubs: Club[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const ClubsList = ({ clubs, isLoading, isError }: ClubsListProps) => {
  if (isLoading) return <p>Loading...</p>;

  if (isError) {
    return (
      <p className='text-danger'>There was an error while loading the clubs</p>
    );
  }

  if (!clubs?.length) {
    return (
      <div className='rounded-xl border border-border bg-surface px-6 py-10 text-center'>
        <p className='font-medium'>No clubs found</p>
        <p className='mt-1 text-sm text-muted'>
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <section>
      <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
        {clubs.map((club) => (
          <li
            key={club.id}
            className='cursor-pointer transition-colors hover:bg-elevated'
          >
            <ClubElement club={club} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ClubsList;
