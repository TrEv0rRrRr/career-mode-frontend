import { BriefcaseBusiness } from 'lucide-react';

const OfficePageHeader = () => (
  <header className='flex items-center gap-4 border-b border-border pb-6'>
    <div className='flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
      <BriefcaseBusiness size={24} aria-hidden='true' />
    </div>
    <div>
      <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
        Club management
      </p>
      <h1 className='mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
        Office
      </h1>
      <p className='mt-1 text-sm text-muted'>
        Your club's command center for squad, transfers, performance, and
        honours.
      </p>
    </div>
  </header>
);

export default OfficePageHeader;
