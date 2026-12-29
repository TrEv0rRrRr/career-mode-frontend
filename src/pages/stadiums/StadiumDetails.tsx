import { formatDate } from '@/helpers/formatDate.ts';
import { formatStadiumCapacity } from '@/helpers/formatStadiumCapacity.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { useStadium } from '@/hooks/entities/stadium/useStadium.ts';
import stadiumPlaceholder from '@/images/placeholders/stadium.png';
import clubPlaceholder from '@/images/placeholders/team.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import DetailCard from '@/shared/ui/DetailCard.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { CalendarDays, MapPin, Users } from 'lucide-react';
import { Link, useParams } from 'react-router';

const StadiumDetails = () => {
  const { stadiumId } = useParams();
  const id = Number(stadiumId);
  const hasValidId = Number.isInteger(id) && id > 0;
  const {
    data: stadium,
    isLoading,
    isError,
  } = useStadium(hasValidId ? id : undefined);

  const { country, countryImg } = useCountries(stadium?.countryId);
  const { data: stadiumImages } = useImages(ImageEntityType.STADIUMS);
  const { data: clubImages } = useImages(ImageEntityType.CLUBS);
  const { data: nationalTeamImages } = useImages(
    ImageEntityType.NATIONAL_TEAMS,
  );

  const stadiumImage = getEntityImage(stadiumImages, id);
  const homeClub = stadium?.homeClub;
  const homeNationalTeam = stadium?.homeNationalTeam;
  const homeTeam = homeClub ?? homeNationalTeam;
  const homeTeamImage = homeClub
    ? getEntityImage(clubImages, homeClub.id)?.url
    : homeNationalTeam
      ? getEntityImage(nationalTeamImages, homeNationalTeam.id)?.url
      : undefined;

  return (
    <EntityDetailsPage entityId={hasValidId ? id : 0}>
      {!hasValidId && (
        <p role='alert' className='text-sm text-danger'>
          Invalid stadium ID.
        </p>
      )}

      {hasValidId && isLoading && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading stadium...
        </div>
      )}

      {hasValidId && !isLoading && (isError || !stadium) && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this stadium. Please try again.
        </p>
      )}

      {stadium && (
        <>
          <main className='overflow-hidden rounded-2xl border border-border bg-card'>
            <header className='flex flex-col items-center gap-6 bg-linear-to-br from-primary/15 via-card to-card p-6 text-center sm:flex-row sm:p-8 sm:text-left'>
              <div className='flex size-40 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background/80 p-2 shadow-sm sm:size-48'>
                <img
                  src={stadiumImage?.url ?? stadiumPlaceholder}
                  alt={`${stadium.name} stadium`}
                  className='size-full object-cover'
                />
              </div>
              <div className='min-w-0 flex-1'>
                <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
                  Stadium profile
                </p>
                <h1 className='mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  {stadium.name}
                </h1>
                <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                  <CountryImg
                    countryImg={countryImg || undefined}
                    countryName={country || undefined}
                    size='lg'
                  />
                  <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                    {formatStadiumCapacity(stadium.capacity)}
                  </span>
                </div>
              </div>
            </header>

            <section
              aria-label='Stadium information'
              className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3'
            >
              <DetailCard
                cardTitle='Capacity'
                cardContent={formatStadiumCapacity(stadium.capacity)}
                Icon={Users}
              />
              <DetailCard
                cardTitle='Opened'
                cardContent={formatDate(stadium.openingDate.toString())}
                Icon={CalendarDays}
              />
              <DetailCard
                cardTitle='Location'
                cardContent={country || '—'}
                Icon={MapPin}
              />
            </section>
          </main>

          <section aria-labelledby='home-team-heading'>
            <div className='mb-3'>
              <p className='text-sm font-medium text-primary'>Home ground</p>
              <h2
                id='home-team-heading'
                className='mt-1 text-xl font-semibold text-foreground'
              >
                Home team
              </h2>
            </div>

            {homeTeam ? (
              homeClub ? (
                <Link
                  to={`/clubs/${homeClub.id}`}
                  className='group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/40 hover:bg-elevated sm:p-5'
                >
                  <div className='flex size-14 shrink-0 items-center justify-center rounded-xl bg-white p-2'>
                    <img
                      src={homeTeamImage ?? clubPlaceholder}
                      alt={`${homeClub.name} logo`}
                      className='size-full object-contain'
                    />
                  </div>
                  <div className='min-w-0 flex-1'>
                    <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                      Club
                    </p>
                    <p className='mt-1 truncate font-semibold text-foreground group-hover:text-primary'>
                      {homeClub.name}
                    </p>
                  </div>
                  <span className='text-sm font-medium text-primary'>
                    View club
                  </span>
                </Link>
              ) : (
                <article className='flex items-center gap-4 rounded-xl border border-border bg-surface p-4 sm:p-5'>
                  <div className='flex size-14 shrink-0 items-center justify-center rounded-xl bg-white p-2'>
                    <img
                      src={homeTeamImage ?? clubPlaceholder}
                      alt={`${homeTeam.name} logo`}
                      className='size-full object-contain'
                    />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                      National team
                    </p>
                    <p className='mt-1 truncate font-semibold text-foreground'>
                      {homeNationalTeam?.name}
                    </p>
                  </div>
                </article>
              )
            ) : (
              <p className='rounded-xl border border-border bg-surface px-4 py-8 text-center text-sm text-muted'>
                No home team is associated with this stadium.
              </p>
            )}
          </section>
        </>
      )}
    </EntityDetailsPage>
  );
};

export default StadiumDetails;
