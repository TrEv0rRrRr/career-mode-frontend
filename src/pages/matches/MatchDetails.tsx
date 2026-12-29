import { capitalizeString } from '@/helpers/capitalizeString.ts';
import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { useMatch } from '@/hooks/entities/match/useMatch.ts';
import competitionPlaceholder from '@/images/placeholders/competition.png';
import clubPlaceholder from '@/images/placeholders/team.png';
import EntityDetailsPage from '@/shared/pages/EntityDetailsPage.tsx';
import { ImageEntityType, MatchStatus } from '@/types/enums.ts';
import { CalendarDays, Clock3, MapPin } from 'lucide-react';
import { Link, useParams } from 'react-router';
import TeamPanel from './ui/TeamPanel.tsx';

const MatchDetails = () => {
  const { matchId } = useParams();

  const id = Number(matchId);

  const hasValidId = Number.isInteger(id) && id > 0;

  const { careerId, isLoading: isCareerLoading } = useCareerContext();

  const {
    data: match,
    isLoading: isMatchLoading,
    isError,
  } = useMatch(hasValidId ? id : undefined, careerId);

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: nationalTeamImages } = useImages(
    ImageEntityType.NATIONAL_TEAMS,
  );

  const { data: competitionImages } = useImages(ImageEntityType.COMPETITIONS);

  const isLoading = isCareerLoading || isMatchLoading;

  const homeTeam = match?.homeClub ?? match?.homeNationalTeam ?? null;

  const awayTeam = match?.awayClub ?? match?.awayNationalTeam ?? null;

  const homeTeamImages = match?.homeClub ? clubImages : nationalTeamImages;

  const awayTeamImages = match?.awayClub ? clubImages : nationalTeamImages;

  const homeTeamImage = homeTeam
    ? getEntityImage(homeTeamImages, homeTeam.id)?.url
    : undefined;

  const awayTeamImage = awayTeam
    ? getEntityImage(awayTeamImages, awayTeam.id)?.url
    : undefined;

  const competitionImage = match
    ? getEntityImage(competitionImages, match.competition.id)?.url
    : undefined;

  const isPlayed = match?.status === MatchStatus.PLAYED;

  const homeTeamId = match
    ? (match.homeClubId ?? match.homeNationalTeamId)
    : null;

  const awayTeamId = match
    ? (match.awayClubId ?? match.awayNationalTeamId)
    : null;

  const winnerId = match
    ? (match.winnerClubId ?? match.winnerNationalTeamId)
    : null;

  const homeIsWinner = isPlayed && winnerId !== null && winnerId === homeTeamId;

  const awayIsWinner = isPlayed && winnerId !== null && winnerId === awayTeamId;

  const isDraw =
    isPlayed && winnerId === null && match?.homeGoals === match?.awayGoals;

  const hasKickoffTime = match ? /\d{2}:\d{2}/.test(match.date) : false;

  const kickoffTime = match
    ? new Date(match.date).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      })
    : undefined;

  const competitionFormat = match
    ? typeof match.competition.format === 'string'
      ? capitalizeString(
          match.competition.format.replaceAll('_', ' ').toLowerCase(),
        )
      : typeof match.competition.type === 'string'
        ? capitalizeString(
            match.competition.type.replaceAll('_', ' ').toLowerCase(),
          )
        : 'Competition'
    : undefined;

  return (
    <EntityDetailsPage entityId={hasValidId ? id : 0}>
      {!hasValidId && (
        <p role='alert' className='text-sm text-danger'>
          Invalid match ID.
        </p>
      )}

      {hasValidId && isLoading && (
        <div className='rounded-2xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading match...
        </div>
      )}

      {hasValidId && !isLoading && (isError || !match) && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load this match. Please try again.
        </p>
      )}

      {match && (
        <>
          <main className='overflow-hidden rounded-2xl border border-border bg-card'>
            <header className='bg-linear-to-br from-primary/15 via-card to-card p-5 sm:p-8'>
              <div className='flex flex-wrap items-center justify-center gap-2 text-center'>
                <img
                  src={competitionImage ?? competitionPlaceholder}
                  alt=''
                  className='size-6 object-contain'
                />
                <Link
                  to={`/competitions/${match.competition.id}/editions/${match.competitionEditionId}`}
                  className='text-sm font-semibold text-foreground hover:text-primary hover:underline'
                >
                  {match.competition.name}
                </Link>
                <span className='text-muted' aria-hidden='true'>
                  ·
                </span>
                <span className='text-sm text-muted'>{competitionFormat}</span>
              </div>

              <div className='mt-8 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 sm:gap-8'>
                <TeamPanel
                  team={homeTeam}
                  imageUrl={homeTeamImage}
                  placeholderUrl={clubPlaceholder}
                  side='home'
                  winner={homeIsWinner}
                />

                <div className='flex min-w-20 flex-col items-center sm:min-w-32'>
                  {isPlayed ? (
                    <>
                      <p className='font-mono text-4xl font-bold tracking-tight text-foreground tabular-nums sm:text-6xl'>
                        {match.homeGoals}
                        <span className='px-1 text-muted sm:px-2'>:</span>
                        {match.awayGoals}
                      </p>
                      <p className='mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-success'>
                        Full time
                      </p>
                    </>
                  ) : (
                    <>
                      <p className='font-mono text-3xl font-bold tracking-tight text-muted sm:text-5xl'>
                        VS
                      </p>
                      <p className='mt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-primary'>
                        Upcoming
                      </p>
                    </>
                  )}
                  {isDraw && (
                    <span className='mt-2 rounded-full bg-elevated px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-muted'>
                      Draw
                    </span>
                  )}
                </div>

                <TeamPanel
                  team={awayTeam}
                  imageUrl={awayTeamImage}
                  placeholderUrl={clubPlaceholder}
                  side='away'
                  winner={awayIsWinner}
                />
              </div>

              {match.finishType === 'PENALTIES' &&
                match.homePenaltyGoals !== null &&
                match.awayPenaltyGoals !== null && (
                  <p className='mt-6 text-center text-sm font-medium text-muted'>
                    Penalties{' '}
                    <span className='font-mono font-bold text-foreground'>
                      {match.homePenaltyGoals} – {match.awayPenaltyGoals}
                    </span>
                  </p>
                )}
              {match.finishType === 'EXTRA_TIME' && (
                <p className='mt-6 text-center text-xs font-medium text-muted'>
                  Decided after extra time
                </p>
              )}
            </header>

            <div className='grid gap-3 border-t border-border p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-4'>
              <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
                <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                  <CalendarDays size={19} aria-hidden='true' />
                </div>
                <div className='min-w-0'>
                  <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                    Date
                  </p>
                  <p className='mt-1 text-sm font-semibold text-foreground'>
                    {formatDate(match.date)}
                  </p>
                </div>
              </article>

              {hasKickoffTime && kickoffTime && (
                <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
                  <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                    <Clock3 size={19} aria-hidden='true' />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                      Kickoff
                    </p>
                    <p className='mt-1 text-sm font-semibold text-foreground'>
                      {kickoffTime}
                    </p>
                  </div>
                </article>
              )}

              {match.matchday !== null && (
                <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
                  <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                    <span className='font-mono text-sm font-bold text-primary'>
                      {match.matchday}
                    </span>
                  </div>
                  <div className='min-w-0'>
                    <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                      Matchday
                    </p>
                    <p className='mt-1 text-sm font-semibold text-foreground'>
                      {capitalizeString(
                        match.type.replaceAll('_', ' ').toLowerCase(),
                      )}
                    </p>
                  </div>
                </article>
              )}

              {match.leg && (
                <article className='flex items-center gap-3 rounded-xl border border-border bg-background p-4'>
                  <div className='flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary'>
                    <span className='font-mono text-sm font-bold text-primary'>
                      {match.leg === 'FIRST' ? '1' : '2'}
                    </span>
                  </div>
                  <div className='min-w-0'>
                    <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                      Knockout tie
                    </p>
                    <p className='mt-1 text-sm font-semibold text-foreground'>
                      {match.leg === 'FIRST' ? 'First leg' : 'Second leg'}
                    </p>
                  </div>
                </article>
              )}
            </div>
          </main>

          <section aria-labelledby='match-venue-heading'>
            <div className='mb-3'>
              <p className='text-sm font-medium text-primary'>Match details</p>
              <h2
                id='match-venue-heading'
                className='mt-1 text-xl font-semibold text-foreground'
              >
                Venue & competition
              </h2>
            </div>
            <div className='grid gap-3 md:grid-cols-2'>
              <Link to={`/stadiums/${match.stadium.id}`}>
                <article className='flex items-center gap-4 rounded-xl border border-border bg-surface p-4 sm:p-5'>
                  <div className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary'>
                    <MapPin size={20} aria-hidden='true' />
                  </div>
                  <div className='min-w-0'>
                    <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                      Stadium
                    </p>
                    <p className='mt-1 truncate font-semibold text-foreground'>
                      {match.stadium.name}
                    </p>
                    <p className='mt-1 text-xs text-muted'>
                      Capacity {match.stadium.capacity.toLocaleString()}
                    </p>
                  </div>
                </article>
              </Link>

              <Link
                to={`/competitions/${match.competition.id}/editions/${match.competitionEditionId}`}
                className='group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-primary/40 hover:bg-elevated sm:p-5'
              >
                <div className='flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 p-2'>
                  <img
                    src={competitionImage ?? competitionPlaceholder}
                    alt=''
                    className='size-full object-contain'
                  />
                </div>
                <div className='min-w-0 flex-1'>
                  <p className='text-xs font-medium uppercase tracking-wide text-muted'>
                    Competition
                  </p>
                  <p className='mt-1 truncate font-semibold text-foreground group-hover:text-primary'>
                    {match.competition.name}
                  </p>
                  <p className='mt-1 text-xs text-muted'>
                    {competitionFormat} edition
                  </p>
                </div>
              </Link>
            </div>
          </section>
        </>
      )}
    </EntityDetailsPage>
  );
};

export default MatchDetails;
