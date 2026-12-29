import type { Entity } from '@/types/entity.ts';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

type EntityElementProps = {
  entity: NonNullable<Entity>;
  entityName: string;
  children: ReactNode;
};

const EntityElement = ({
  entity,
  entityName,
  children,
}: EntityElementProps) => {
  return (
    <Link to={`/${entityName}/${entity.id}`}>
      <div
        key={entity.id}
        className='group flex items-center gap-4 border border-border bg-card p-4 transition-colors hover:bg-card-hover'
      >
        {children}
      </div>
    </Link>
  );
};

export default EntityElement;
