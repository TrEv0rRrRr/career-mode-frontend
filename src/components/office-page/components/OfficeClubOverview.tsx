import type { Club } from '@/entities/club.ts';
import type { Image } from '@/entities/image.ts';
import type { LucideIcon } from 'lucide-react';
import { Link } from 'react-router';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { MapPin } from 'lucide-react';

export interface OfficeMetric {
  label: string;
  value: string | number;
  detail: string;
  Icon: LucideIcon;
}

interface OfficeClubOverviewProps {
  club: Club;
  clubImage: Image | undefined;
  country: string | 0 | null | undefined;
  countryImg: Image | 0 | null | undefined;
  metrics: OfficeMetric[];
  clubPlaceholder: string;
}

const OfficeClubOverview = ({
  club,
  clubImage,
  country,
  countryImg,
  metrics,
  clubPlaceholder,
}: OfficeClubOverviewProps) => (
  <main className='overflow-hidden rounded-2xl border border-border bg-card'>
    <header className='flex flex-col items-center gap-5 bg-linear-to-br from-primary/15 via-card to-card p-6 text-center sm:flex-row sm:p-8 sm:text-left'>
      <div className='flex size-28 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/80 p-3 sm:size-32'>
        <img
          src={clubImage?.url ?? clubPlaceholder}
          alt={`${club.name} crest`}
          className='size-full object-contain'
        />
      </div>
      <div className='min-w-0 flex-1'>
        <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
          Your club
        </p>
        <h2 className='mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
          {club.name}
        </h2>
        <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
          <CountryImg
            countryImg={countryImg || undefined}
            countryName={country || undefined}
            size='md'
          />
          <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
            {club.confederation}
          </span>
          <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
            {club.shortName}
          </span>
        </div>
      </div>
      <div className='flex flex-wrap justify-center gap-2 sm:justify-end'>
        <Link
          to={`/clubs/${club.id}`}
          className='rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary'
        >
          Club profile
        </Link>
        <Link
          to={`/stadiums/${club.stadium.id}`}
          className='flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary'
        >
          <MapPin size={14} aria-hidden='true' />
          {club.stadium.name}
        </Link>
      </div>
    </header>

    <section
      aria-label='Club overview'
      className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-4'
    >
      {metrics.map(({ label, value, detail, Icon }) => (
        <article
          key={label}
          className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'
        >
          <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
            <Icon size={19} aria-hidden='true' />
          </div>
          <div className='min-w-0'>
            <p className='text-xs font-medium uppercase tracking-wide text-muted'>
              {label}
            </p>
            <p className='mt-1 truncate text-lg font-bold tabular-nums text-foreground'>
              {value}
            </p>
            <p className='truncate text-[11px] text-muted'>{detail}</p>
          </div>
        </article>
      ))}
    </section>
  </main>
);

export default OfficeClubOverview;
