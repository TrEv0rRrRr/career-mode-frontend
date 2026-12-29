import PlayerElement from '@/components/players-page/components/PlayerElement.tsx';
import { formatDate } from '@/helpers/formatDate.ts';
import { formatStadiumCapacity } from '@/helpers/formatStadiumCapacity.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { useNationalTeam } from '@/hooks/entities/national-team/useNationalTeam.ts';
import { default as nationalTeamPlaceholder } from '@/images/placeholders/team.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import DetailCard from '@/shared/ui/DetailCard.tsx';
import HistorySection from '@/shared/ui/HistorySection.tsx';
import HistoryTeamEntry from '@/shared/ui/HistoryTeamEntry.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { CalendarDays, Hash, MapPin, Users } from 'lucide-react';
import { Link, useParams } from 'react-router';

const NationalTeamDetails = () => {
  const { nationalTeamId } = useParams();
  const id = Number(nationalTeamId);
  const hasValidId = Number.isInteger(id) && id > 0;
  const { careerId } = useCareerContext();

  const { nationalTeam, squad, managerHistory } = useNationalTeam(
    hasValidId ? id : undefined,
    careerId,
  );

  const nationalTeamData = nationalTeam.data;
  const squadData = squad.data;
  const managerHistoryData = managerHistory.data;

  const { country, countryImg } = useCountries(nationalTeamData?.countryId);
  const { data: nationalTeamImages } = useImages(
    ImageEntityType.NATIONAL_TEAMS,
  );
  const nationalTeamImg = getEntityImage(nationalTeamImages, id);

  return (
    <EntityDetailsPage entityId={id}>
      {!hasValidId && (
        <p role='alert' className='text-sm text-danger'>
          Invalid national team ID.
        </p>
      )}

      {hasValidId && nationalTeam.isLoading && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading national team...
        </div>
      )}

      {hasValidId && !nationalTeam.isLoading && nationalTeam.isError && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this national team. Please try again.
        </p>
      )}

      {nationalTeamData && (
        <>
          <main className='overflow-hidden rounded-2xl border border-border bg-card'>
            <header className='flex flex-col items-center gap-5 bg-linear-to-br from-primary/10 via-card to-card p-6 text-center sm:flex-row sm:items-center sm:p-8 sm:text-left'>
              <div className='flex size-36 shrink-0 items-center justify-center rounded-2xl border border-border bg-background/80 p-3 shadow-sm sm:size-40'>
                <img
                  src={nationalTeamImg?.url ?? nationalTeamPlaceholder}
                  alt={`${nationalTeamData.name} logo`}
                  className='size-full object-contain'
                />
              </div>
              <div className='min-w-0'>
                <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
                  National team profile
                </p>
                <h1 className='mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                  {nationalTeamData.name}
                </h1>
                <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                  <CountryImg
                    countryImg={countryImg}
                    countryName={country}
                    size='lg'
                  />
                  <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                    {nationalTeamData.confederation}
                  </span>
                </div>
              </div>
            </header>

            <section
              aria-label='National team information'
              className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3'
            >
              <DetailCard
                cardTitle='Short name'
                cardContent={nationalTeamData.shortName}
                Icon={Hash}
              />

              <DetailCard
                cardTitle='Founded'
                cardContent={formatDate(nationalTeamData.foundationDate)}
                Icon={CalendarDays}
              />

              <Link to={`/stadiums/${nationalTeamData.stadium.id}`}>
                <DetailCard
                  cardTitle='Home stadium'
                  cardContent={nationalTeamData.stadium.name}
                  Icon={MapPin}
                />
              </Link>

              <DetailCard
                cardTitle='Primary color'
                cardContent={nationalTeamData.primaryColor}
              >
                <span
                  className='size-10 shrink-0 rounded-lg border border-border'
                  style={{ backgroundColor: nationalTeamData.primaryColor }}
                  aria-hidden='true'
                />
              </DetailCard>

              <DetailCard
                cardTitle='Secondary color'
                cardContent={nationalTeamData.secondaryColor}
              >
                <span
                  className='size-10 shrink-0 rounded-lg border border-border'
                  style={{ backgroundColor: nationalTeamData.secondaryColor }}
                  aria-hidden='true'
                />
              </DetailCard>

              <Link to={`/stadiums/${nationalTeamData.stadium.id}`}>
                <DetailCard
                  cardTitle='Stadium capacity'
                  cardContent={formatStadiumCapacity(
                    nationalTeamData.stadium.capacity,
                  )}
                  Icon={Users}
                />
              </Link>
            </section>
          </main>

          <section aria-labelledby='national-team-squad-heading'>
            <div className='mb-4 flex items-end justify-between gap-4'>
              <div>
                <p className='text-sm font-medium text-primary'>Call-ups</p>
                <h2
                  id='national-team-squad-heading'
                  className='mt-1 text-xl font-semibold text-foreground'
                >
                  Current squad
                </h2>
              </div>
              {squadData && !squad.isError && (
                <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
                  {squadData.length} players
                </span>
              )}
            </div>

            {squad.isLoading && (
              <p className='rounded-xl border border-border bg-surface px-5 py-10 text-center text-sm text-muted'>
                Loading squad...
              </p>
            )}
            {squad.isError && (
              <p
                role='alert'
                className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
              >
                Unable to load this national team's squad.
              </p>
            )}
            {!careerId && !squad.isLoading && !squad.isError && (
              <p className='rounded-xl border border-border bg-surface px-5 py-8 text-center text-sm text-muted'>
                Select a career to view this national team's squad.
              </p>
            )}
            {!squad.isLoading && !squad.isError && squadData?.length === 0 && (
              <p className='rounded-xl border border-border bg-surface px-5 py-8 text-center text-sm text-muted'>
                No players are called up to this national team in the selected
                career.
              </p>
            )}
            {!squad.isLoading &&
              !squad.isError &&
              squadData &&
              squadData.length > 0 && (
                <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
                  {squadData.map((member) => (
                    <li key={`${member.player.id}-${member.startDate}`}>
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

          <HistorySection
            title='Manager history'
            hasCareer={careerId !== undefined}
            isLoading={managerHistory.isLoading}
            isError={managerHistory.isError}
            isEmpty={managerHistoryData?.length === 0}
            errorMessage="Unable to load this national team's manager history."
            emptyMessage='No managers are recorded for this national team in the selected career.'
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
        </>
      )}
    </EntityDetailsPage>
  );
};

export default NationalTeamDetails;
