import type { ReactNode } from 'react';
import BackButton from '../ui/BackButton.tsx';

interface EntityDetailsPage {
  entityId: number;
  children: ReactNode;
}

const EntityDetailsPage = ({ entityId, children }: EntityDetailsPage) => {
  return (
    <div className='flex flex-col gap-6' key={entityId}>
      <BackButton />
      {children}
    </div>
  );
};

export default EntityDetailsPage;
