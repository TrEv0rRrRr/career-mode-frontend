import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useClub } from '@/hooks/entities/club/useClub.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import BackButton from '@/shared/ui/BackButton.tsx';
import ClubImage from '@/shared/ui/ClubImage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { useParams } from 'react-router';

const ClubDetails = () => {
  const { clubId } = useParams();

  const id = Number(clubId);

  const { data: club } = useClub(id);

  const { data: countriesData } = useCountries();

  const countries = new Map<number, string>(
    countriesData?.map((c) => [c.id, c.name]),
  );

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: countryImages } = useImages(ImageEntityType.COUNTRIES);

  const clubImg = getEntityImage(clubImages, id);

  const countryImg = getEntityImage(countryImages, Number(club?.countryId));

  const country = countries.get(Number(club?.countryId));

  return (
    <div className='flex flex-col gap-6' key={clubId}>
      <BackButton />
      {club && (
        <main className='overflow-hidden rounded-2xl border border-border bg-card'>
          <header className='flex flex-col items-center gap-5 bg-linear-to-br from-primary/10 via-card to-card p-6 text-center sm:flex-row sm:items-center sm:p-8 sm:text-left'>
            <div className='flex size-36 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/80 p-3 shadow-sm sm:size-40'>
              <ClubImage
                clubName={club.name}
                imgUrl={clubImg?.url}
                primaryColor={club.primaryColor}
                secondaryColor={club.secondaryColor}
                size='size-full'
              />
            </div>
            <div className='min-w-0'>
              <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
                Club profile
              </p>
              <h1 className='mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                {club.name}
              </h1>
              <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                <CountryImg
                  countryImg={countryImg}
                  countryName={country}
                  size='lg'
                />
                <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                  {club.confederation}
                </span>
              </div>
            </div>
          </header>

          <section
            aria-label='Club information'
            className='grid gap-3 border-t border-border p-4 sm:grid-cols-3 sm:p-6'
          >
            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <CalendarDays size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Founded
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {formatDate(club.foundationDate)}
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <MapPin size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Home stadium
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {club.stadium.name}
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Users size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Stadium capacity
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {new Intl.NumberFormat('en').format(club.stadium.capacity)}{' '}
                  seats
                </p>
              </div>
            </article>
          </section>
        </main>
      )}
    </div>
  );
};

export default ClubDetails;
