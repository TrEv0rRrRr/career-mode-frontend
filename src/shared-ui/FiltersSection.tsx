import type { ReactNode } from 'react';
import ClearFilters from './ClearFilters.tsx';

interface FiltersSectionProps {
  className: string;
  hasFilters: boolean;
  reset: () => void;
  children: ReactNode;
}

const FiltersSection = ({
  className,
  hasFilters,
  reset,
  children,
}: FiltersSectionProps) => {
  return (
    <section className='rounded-xl border border-border bg-surface p-4'>
      <ClearFilters hasFilters={hasFilters} reset={reset} />
      <div className={className}>{children}</div>
    </section>
  );
};

export default FiltersSection;
