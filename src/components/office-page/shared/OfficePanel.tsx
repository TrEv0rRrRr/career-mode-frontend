import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

interface OfficePanelProps {
  titleId: string;
  eyebrow: string;
  title: string;
  Icon: LucideIcon;
  trailing?: ReactNode;
  children: ReactNode;
}

const OfficePanel = ({
  titleId,
  eyebrow,
  title,
  Icon,
  trailing,
  children,
}: OfficePanelProps) => (
  <section
    aria-labelledby={titleId}
    className='rounded-2xl border border-border bg-surface p-5 sm:p-6'
  >
    <div className='flex items-start justify-between gap-3'>
      <div className='flex items-start gap-3'>
        <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
          <Icon size={19} aria-hidden='true' />
        </div>
        <div>
          <p className='text-sm font-medium text-primary'>{eyebrow}</p>
          <h2
            id={titleId}
            className='mt-1 text-lg font-semibold text-foreground'
          >
            {title}
          </h2>
        </div>
      </div>
      {trailing}
    </div>
    {children}
  </section>
);

export default OfficePanel;
