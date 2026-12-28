import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface DetailCardProps {
  cardTitle: string;
  cardContent: string;
  Icon?: LucideIcon;
  children?: ReactNode;
}

const DetailCard = ({
  cardTitle,
  cardContent,
  children,
  Icon,
}: DetailCardProps) => {
  return (
    <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
      {Icon ? (
        <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
          <Icon size={19} aria-hidden='true' />
        </div>
      ) : (
        children
      )}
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
