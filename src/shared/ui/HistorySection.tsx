import type { ReactNode } from 'react';

type HistorySectionProps = {
  title: string;
  hasCareer: boolean;
  isLoading: boolean;
  isError: boolean;
  isEmpty: boolean;
  errorMessage: string;
  emptyMessage: string;
  children: ReactNode;
};

const HistorySection = ({
  title,
  hasCareer,
  isLoading,
  isError,
  isEmpty,
  errorMessage,
  emptyMessage,
  children,
}: HistorySectionProps) => (
  <section aria-label={title}>
    <h2 className='mb-4 text-xl font-semibold text-foreground'>{title}</h2>

    {hasCareer && isLoading && (
      <p className='rounded-xl border border-border bg-surface px-5 py-10 text-center text-sm text-muted'>
        Loading {title.toLowerCase()}...
      </p>
    )}
    {hasCareer && isError && (
      <p
        role='alert'
        className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
      >
        {errorMessage}
      </p>
    )}
    {!hasCareer && (
      <p className='rounded-xl border border-border bg-surface px-5 py-8 text-center text-sm text-muted'>
        Select a career to view this history.
      </p>
    )}
    {hasCareer && !isLoading && !isError && isEmpty && (
      <p className='rounded-xl border border-border bg-surface px-5 py-8 text-center text-sm text-muted'>
        {emptyMessage}
      </p>
    )}
    {hasCareer && !isLoading && !isError && !isEmpty && children}
  </section>
);

export default HistorySection;
