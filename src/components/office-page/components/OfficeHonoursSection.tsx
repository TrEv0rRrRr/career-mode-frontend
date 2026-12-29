import OfficeSectionHeading from '../shared/OfficeSectionHeading.tsx';
import { Crown, Trophy } from 'lucide-react';
import { Link } from 'react-router';

export interface OfficeTrophy {
  id: number;
  competitionId: number;
  competitionName: string;
  seasonCode: string;
}

interface OfficeHonoursSectionProps {
  trophies: OfficeTrophy[];
}

const OfficeHonoursSection = ({ trophies }: OfficeHonoursSectionProps) => {
  return (
    <section aria-labelledby='honours-heading'>
      <OfficeSectionHeading
        titleId='honours-heading'
        eyebrow='Club history'
        title='Honours'
        trailing={
          <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
            {trophies.length} titles
          </span>
        }
      />

      {trophies.length > 0 ? (
        <ul className='grid gap-3 sm:grid-cols-2 xl:grid-cols-3'>
          {trophies.map((trophy) => (
            <li key={trophy.id}>
              <Link
                to={`/competitions/${trophy.competitionId}/editions/${trophy.id}`}
                className='group flex h-full items-center gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/40 hover:bg-elevated'
              >
                <span className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-warning/10 text-warning'>
                  <Trophy size={19} aria-hidden='true' />
                </span>
                <span className='min-w-0 flex-1'>
                  <span className='block truncate text-sm font-semibold text-foreground group-hover:text-primary'>
                    {trophy.competitionName}
                  </span>
                  <span className='mt-1 block text-xs text-muted'>
                    Season {trophy.seasonCode}
                  </span>
                </span>
                <Crown
                  size={16}
                  className='shrink-0 text-warning'
                  aria-hidden='true'
                />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className='rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted'>
          No titles recorded for this club yet.
        </p>
      )}
    </section>
  );
};

export default OfficeHonoursSection;
