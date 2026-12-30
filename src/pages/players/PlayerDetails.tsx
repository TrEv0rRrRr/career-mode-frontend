import { capitalizeString } from '@/helpers/capitalizeString.ts';
import { determineOverallTextColor } from '@/helpers/determineOverallTextColor.ts';
import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { getPersonAge } from '@/helpers/getPersonAge';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { usePlayer } from '@/hooks/entities/player/usePlayer.ts';
import playerPlaceholder from '@/images/placeholders/player.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import HistorySection from '@/shared/ui/HistorySection.tsx';
import HistoryTeamEntry from '@/shared/ui/HistoryTeamEntry.tsx';
import PlayerPrimaryPosition from '@/shared/ui/PlayerPrimaryPosition.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { Cake, CalendarDays, Footprints, Ruler, Weight } from 'lucide-react';
import { useParams } from 'react-router';

const PlayerDetails = () => {
  const { careerId } = useCareerContext();
  const { playerId } = useParams();

  const id = Number(playerId);

  const hasValidId = Number.isInteger(id) && id > 0;

  const { player, clubHistory, callUpHistory } = usePlayer(
    hasValidId ? id : undefined,
    careerId,
  );

  const playerData = player.data;

  const isLoading = player.isLoading;

  const isError = player.isError;

  const { country, countryImg } = useCountries(playerData?.countryId);

  const { data: playerImages } = useImages(ImageEntityType.PLAYERS);

  const playerImg = player ? getEntityImage(playerImages, id) : undefined;

  const playerAge = player
    ? getPersonAge(playerData?.birthDate, new Date())
    : '—';

  return (
    <EntityDetailsPage entityId={id}>
      {!hasValidId && (
        <p role='alert' className='text-sm text-danger'>
          Invalid player ID.
        </p>
      )}

      {isLoading && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading player...
        </div>
      )}

      {!isLoading && (isError || (hasValidId && !player)) && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this player. Please try again.
        </p>
      )}

      {playerData && (
        <main className='overflow-hidden rounded-2xl border border-border bg-card'>
          <header className='relative flex flex-col items-center gap-6 bg-linear-to-br from-primary/15 via-card to-card p-6 text-center sm:flex-row sm:items-end sm:p-8 sm:text-left'>
            <div className='flex size-40 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background/80 p-2 shadow-sm sm:size-48'>
              <img
                src={playerImg?.url ?? playerPlaceholder}
                alt={`${playerData.name} portrait`}
                className='size-full object-cover'
              />
            </div>

            <div className='min-w-0 flex-1 pb-1'>
              <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
                Player profile
              </p>
              <h1 className='mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl'>
                {playerData.name}
              </h1>
              <div className='mt-3 flex flex-wrap items-center justify-center gap-3 sm:justify-start'>
                <CountryImg
                  countryImg={countryImg || undefined}
                  countryName={country || undefined}
                  size='lg'
                />
                <span className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'>
                  {capitalizeString(playerData.preferredFoot)} foot
                </span>
                <PlayerPrimaryPosition
                  playerId={playerData.id}
                  className='rounded-full border border-border bg-background/70 px-3 py-1 text-xs font-semibold text-muted'
                />
              </div>
            </div>

            <div className='flex shrink-0 items-center gap-5 rounded-2xl border border-border bg-background/80 px-6 py-4'>
              <div className='flex flex-col items-center'>
                <span className='text-[10px] font-bold uppercase tracking-[0.18em] text-muted'>
                  Overall
                </span>
                <span
                  style={{
                    color: determineOverallTextColor(playerData.overall),
                  }}
                  className='mt-1 text-5xl font-bold leading-none tabular-nums'
                >
                  {playerData.overall}
                </span>
              </div>
              <div
                aria-hidden='true'
                className='h-12 w-px bg-border'
              />
              <div className='flex flex-col items-center'>
                <span className='text-[10px] font-bold uppercase tracking-[0.18em] text-muted'>
                  Potential
                </span>
                <span
                  style={{
                    color: determineOverallTextColor(playerData.potential),
                  }}
                  className='mt-1 text-5xl font-bold leading-none tabular-nums'
                >
                  {playerData.potential}
                </span>
              </div>
            </div>
          </header>

          <section
            aria-label='Player details'
            className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-5'
          >
            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <CalendarDays size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Age
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {playerAge === '—' ? playerAge : `${playerAge} years`}
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Cake size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Date of birth
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {formatDate(playerData.birthDate)}
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Ruler size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Height
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {playerData.height} m
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Weight size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Weight
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {playerData.weight} kg
                </p>
              </div>
            </article>

            <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
              <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                <Footprints size={19} aria-hidden='true' />
              </div>
              <div className='min-w-0'>
                <h2 className='text-xs font-medium uppercase tracking-wide text-muted'>
                  Preferred foot
                </h2>
                <p className='mt-1 truncate text-sm font-semibold text-foreground'>
                  {capitalizeString(playerData.preferredFoot)}
                </p>
              </div>
            </article>
          </section>
        </main>
      )}

      {playerData && (
        <>
          <HistorySection
            title='Club history'
            hasCareer={careerId !== undefined}
            isLoading={clubHistory.isLoading}
            isError={clubHistory.isError}
            isEmpty={clubHistory.data?.length === 0}
            errorMessage="Unable to load this player's club history."
            emptyMessage='No clubs are recorded for this player in the selected career.'
          >
            <ul className='overflow-hidden rounded-xl border border-border bg-surface'>
              {clubHistory.data?.map((entry) => (
                <HistoryTeamEntry
                  key={`${entry.club.id}-${entry.startDate}-${entry.endDate ?? 'current'}`}
                  teamName={entry.club.name}
                  countryId={entry.club.countryId}
                  startDate={entry.startDate}
                  endDate={entry.endDate}
                  href={`/clubs/${entry.club.id}`}
                  detail={`Jersey #${entry.jerseyNumber}`}
                />
              ))}
            </ul>
          </HistorySection>

          <HistorySection
            title='National team history'
            hasCareer={careerId !== undefined}
            isLoading={callUpHistory.isLoading}
            isError={callUpHistory.isError}
            isEmpty={callUpHistory.data?.length === 0}
            errorMessage="Unable to load this player's national team history."
            emptyMessage='No national team call-ups are recorded for this player in the selected career.'
          >
            <ul className='overflow-hidden rounded-xl border border-border bg-surface'>
              {callUpHistory.data?.map((entry) => (
                <HistoryTeamEntry
                  key={`${entry.nationalTeam.id}-${entry.startDate}-${entry.endDate ?? 'current'}`}
                  teamName={entry.nationalTeam.name}
                  countryId={entry.nationalTeam.countryId}
                  startDate={entry.startDate}
                  endDate={entry.endDate}
                  detail={`Jersey #${entry.jerseyNumber}`}
                  href={`/national-teams/${entry.nationalTeam.id}`}
                />
              ))}
            </ul>
          </HistorySection>
        </>
      )}
    </EntityDetailsPage>
  );
};

export default PlayerDetails;
