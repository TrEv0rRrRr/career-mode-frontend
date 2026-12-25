import { SlidersHorizontal, X } from 'lucide-react';

type ClearFiltersProps = {
  hasFilters: boolean;
  reset: () => void;
};

const ClearFilters = ({ hasFilters, reset }: ClearFiltersProps) => {
  return (
    <div className='mb-4 flex items-center justify-between'>
      <div className='flex items-center gap-2'>
        <SlidersHorizontal size={18} className='text-primary' />
        <h2 className='font-semibold'>Filters</h2>
      </div>

      {hasFilters && (
        <button
          type='button'
          onClick={() => reset()}
          className='flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-foreground cursor-pointer'
        >
          <X size={14} />
          Clear filters
        </button>
      )}
    </div>
  );
};

export default ClearFilters;
