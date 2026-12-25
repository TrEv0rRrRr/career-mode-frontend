import type { ReactNode } from 'react';
import PageHeader from '../ui/PageHeader.tsx';

interface EntityPageProps {
  entityName: string;
  children: ReactNode;
}

const EntityPage = ({ entityName, children }: EntityPageProps) => {
  return (
    <div className='flex flex-col gap-8'>
      {/* Header */}
      <PageHeader pageTitle={entityName} />
      {children}
    </div>
  );
};

export default EntityPage;
