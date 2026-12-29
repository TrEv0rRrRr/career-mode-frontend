import type { ReactNode } from 'react';

interface OfficeSectionHeadingProps {
  titleId: string;
  eyebrow: string;
  title: string;
  trailing?: ReactNode;
}

const OfficeSectionHeading = ({
  titleId,
  eyebrow,
  title,
  trailing,
}: OfficeSectionHeadingProps) => (
  <div className='mb-4 flex flex-wrap items-end justify-between gap-4'>
    <div>
      <p className='text-sm font-medium text-primary'>{eyebrow}</p>
      <h2 id={titleId} className='mt-1 text-xl font-semibold text-foreground'>
        {title}
      </h2>
    </div>
    {trailing}
  </div>
);

export default OfficeSectionHeading;
