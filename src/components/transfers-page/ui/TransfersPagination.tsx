import { ChevronLeft, ChevronRight } from 'lucide-react';

interface TransfersPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

const TransfersPagination = ({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}: TransfersPaginationProps) => {
  if (totalItems === 0) return null;

  const firstItem = (currentPage - 1) * 10 + 1;
  const lastItem = Math.min(currentPage * 10, totalItems);

  return (
    <nav
      aria-label='Transfer list pages'
      className='flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between'
    >
      <p className='text-sm text-muted'>
        Showing <span className='font-medium text-foreground'>{firstItem}</span>
        {'–'}
        <span className='font-medium text-foreground'>{lastItem}</span> of{' '}
        <span className='font-medium text-foreground'>{totalItems}</span>{' '}
        transfers
      </p>
      <div className='flex items-center gap-2'>
        <button
          type='button'
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className='flex h-9 items-center gap-1 rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-elevated disabled:cursor-not-allowed disabled:opacity-50'
        >
          <ChevronLeft size={16} aria-hidden='true' />
          Previous
        </button>
        <span aria-live='polite' className='px-2 text-sm text-muted'>
          {currentPage} / {totalPages}
        </span>
        <button
          type='button'
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className='flex h-9 items-center gap-1 rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-elevated disabled:cursor-not-allowed disabled:opacity-50'
        >
          Next
          <ChevronRight size={16} aria-hidden='true' />
        </button>
      </div>
    </nav>
  );
};

export default TransfersPagination;
