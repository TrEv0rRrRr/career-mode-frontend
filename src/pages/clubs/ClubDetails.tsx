import PlayerElement from '@/components/players-page/components/PlayerElement.tsx';
import { formatDate } from '@/helpers/formatDate.ts';
import { formatStadiumCapacity } from '@/helpers/formatStadiumCapacity.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useClub } from '@/hooks/entities/club/useClub.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import DetailCard from '@/shared/ui/DetailCard.tsx';
import HistorySection from '@/shared/ui/HistorySection.tsx';
import HistoryTeamEntry from '@/shared/ui/HistoryTeamEntry.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import {
  BriefcaseBusiness,
  CalendarDays,
  Hash,
  MapPin,
  Users,
} from 'lucide-react';
import { Link, useParams } from 'react-router';

const ClubDetails = () => {
  const { clubId } = useParams();

  const id = Number(clubId);
  const { career, careerId } = useCareerContext();

  const { club, squad, managerHistory } = useClub(id, careerId);

  const clubDate = club.data;

  const squadData = squad.data;

  const isSquadLoading = squad.isLoading;

  const isSquadError = squad.isError;
  const managerHistoryData = managerHistory.data;

  const { country, countryImg } = useCountries(clubDate?.countryId);

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const clubImg = getEntityImage(clubImages, id);

  return (
    <EntityDetailsPage entityId={id}>
      {clubDate && (
        <>
          <main className='overflow-hidden rounded-2xl border border-border bg-card'>
            <header className='flex flex-col items-center gap-5 bg-linear-to-br from-primary/10 via-card to-card p-6 text-center sm:flex-row sm:items-center sm:p-8 sm:text-left'>
              <div className='flex size-36 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/80 p-3 shadow-sm sm:size-40'>
                <img
                  src={clubImg?.url ?? ''}
                  alt={`${clubDate.name} logo`}
                  className='size-full object-contain'
                />
              </div>
              <div className='min-w-0'>
                <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
                  Club profile
                </p>
                <h1 className='mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  {clubDate.name}
                </h1>
                <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                  <CountryImg
                    countryImg={countryImg}
                    countryName={country}
                    size='lg'
                  />
                  <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                    {clubDate.confederation}
                  </span>
                </div>
                {career?.clubId === clubDate.id && (
                  <Link
                    to='/office'
                    className='mt-4 inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary/50 hover:bg-primary/15'
                  >
                    <BriefcaseBusiness size={16} aria-hidden='true' />
                    Manage your club
                  </Link>
                )}
              </div>
            </header>

            <section
              aria-label='Club information'
              className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3'
            >
              <DetailCard
                cardTitle='Short name'
                cardContent={clubDate.shortName}
                Icon={Hash}
              />

              <DetailCard
                cardTitle='Founded'
                cardContent={formatDate(clubDate.foundationDate)}
                Icon={CalendarDays}
              />

              <Link to={`/stadiums/${clubDate.stadium.id}`}>
                <DetailCard
                  cardTitle='Home stadium'
                  cardContent={clubDate.stadium.name}
                  Icon={MapPin}
                />
              </Link>

              <DetailCard
                cardTitle='Primary color'
                cardContent={clubDate.primaryColor}
              >
                <span
                  className='size-10 shrink-0 rounded-lg border border-border'
                  style={{ backgroundColor: clubDate.primaryColor }}
                  aria-hidden='true'
                />
              </DetailCard>

              <DetailCard
                cardTitle=' Secondary color'
                cardContent={clubDate.secondaryColor}
              >
                <span
                  className='size-10 shrink-0 rounded-lg border border-border'
                  style={{ backgroundColor: clubDate.secondaryColor }}
                  aria-hidden='true'
                />
              </DetailCard>

              <Link to={`/stadiums/${clubDate.stadium.id}`}>
                <DetailCard
                  cardTitle='Stadium capacity'
                  cardContent={formatStadiumCapacity(clubDate.stadium.capacity)}
                  Icon={Users}
                />
              </Link>
            </section>
          </main>

          <HistorySection
            title='Manager history'
            hasCareer={careerId !== undefined}
            isLoading={managerHistory.isLoading}
            isError={managerHistory.isError}
            isEmpty={managerHistoryData?.length === 0}
            errorMessage="Unable to load this club's manager history."
            emptyMessage='No managers are recorded for this club in the selected career.'
          >
            <ul className='overflow-hidden rounded-xl border border-border bg-surface'>
              {managerHistoryData?.map((entry) => (
                <HistoryTeamEntry
                  key={entry.id}
                  teamName={entry.manager.name}
                  countryId={entry.manager.countryId}
                  startDate={entry.startDate}
                  endDate={entry.endDate}
                  href={`/managers/${entry.manager.id}`}
                />
              ))}
            </ul>
          </HistorySection>

          <section aria-labelledby='club-squad-heading'>
            <div className='mb-4 flex items-end justify-between gap-4'>
              <div>
                <p className='text-sm font-medium text-primary'>First team</p>
                <h2
                  id='club-squad-heading'
                  className='mt-1 text-xl font-semibold text-foreground'
                >
                  Squad
                </h2>
              </div>
              {squad && !isSquadError && (
                <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
                  {squadData?.length} players
                </span>
              )}
            </div>

            {isSquadLoading && (
              <p className='rounded-xl border border-border bg-surface px-5 py-10 text-center text-sm text-muted'>
                Loading squad...
              </p>
            )}
            {isSquadError && (
              <p
                role='alert'
                className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
              >
                Unable to load this club's squad.
              </p>
            )}
            {!careerId && !isSquadLoading && !isSquadError && (
              <p className='rounded-xl border border-border bg-surface px-5 py-8 text-center text-sm text-muted'>
                Select a career to view this club's squad.
              </p>
            )}
            {!isSquadLoading && !isSquadError && squadData?.length === 0 && (
              <p className='rounded-xl border border-border bg-surface px-5 py-8 text-center text-sm text-muted'>
                No players are registered with this club in the selected career.
              </p>
            )}
            {!isSquadLoading &&
              !isSquadError &&
              squadData &&
              squadData.length > 0 && (
                <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
                  {squadData.map((member) => (
                    <li key={member.id}>
                      <PlayerElement
                        player={member.player}
                        jerseyNumber={member.jerseyNumber}
                        startDate={member.startDate}
                      />
                    </li>
                  ))}
                </ul>
              )}
          </section>
        </>
      )}
    </EntityDetailsPage>
  );
};

export default ClubDetails;
