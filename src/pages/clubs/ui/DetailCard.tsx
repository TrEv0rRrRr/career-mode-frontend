import type { ReactNode } from 'react';

interface DetailCardProps {
  children: ReactNode;
  cardTitle: string;
  cardContent: string;
}

const DetailCard = ({ cardTitle, cardContent, children }: DetailCardProps) => {
  return (
    <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
      {children}
      <div className='min-w-0'>
        <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
          {cardTitle}
        </h2>
        <p className='mt-1 truncate font-mono text-sm font-semibold uppercase text-foreground'>
          {cardContent}
        </p>
      </div>
    </article>
  );
};

export default DetailCard;
