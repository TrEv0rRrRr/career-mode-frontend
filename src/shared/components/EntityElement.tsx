import type { Entity } from '@/types/entity.ts';
import type { ReactNode } from 'react';

type EntityElementProps = {
  entity: Entity;
  children: ReactNode;
};

const EntityElement = ({ entity, children }: EntityElementProps) => {
  return (
    <div
      key={entity.id}
      className='group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-card-hover'
    >
      {children}
    </div>
  );
};

export default EntityElement;
