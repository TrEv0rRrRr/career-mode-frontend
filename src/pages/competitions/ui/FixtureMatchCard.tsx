import type { Image } from '@/entities/image.ts';
import type { Match } from '@/entities/match.ts';
import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import clubPlaceholder from '@/images/placeholders/team.png';
import { MatchStatus } from '@/types/enums.ts';
import { Link } from 'react-router';

interface FixtureMatchCardProps {
  match: Match;
  clubImages?: Image[];
  nationalTeamImages?: Image[];
}

const FixtureMatchCard = ({
  match,
  clubImages,
  nationalTeamImages,
}: FixtureMatchCardProps) => {
  const homeTeam = match.homeClub ?? match.homeNationalTeam;
  const awayTeam = match.awayClub ?? match.awayNationalTeam;
  const homeImage = match.homeClub
    ? getEntityImage(clubImages, match.homeClub.id)?.url
    : match.homeNationalTeam
      ? getEntityImage(nationalTeamImages, match.homeNationalTeam.id)?.url
      : undefined;
  const awayImage = match.awayClub
    ? getEntityImage(clubImages, match.awayClub.id)?.url
    : match.awayNationalTeam
      ? getEntityImage(nationalTeamImages, match.awayNationalTeam.id)?.url
      : undefined;
  const isPlayed = match.status === MatchStatus.PLAYED;

  return (
    <Link to={`/matches/${match.id}`}>
      <article className='rounded-xl border border-border bg-surface p-4'>
        <div className='mb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted'>
          <span className='font-medium'>
            {match.type.replaceAll('_', ' ')}
            {match.matchday !== null && ` · Matchday ${match.matchday}`}
            {match.leg && ` · ${match.leg.toLowerCase()} leg`}
          </span>
          <time dateTime={match.date}>{formatDate(match.date)}</time>
        </div>

        <div className='grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3'>
          <div className='flex min-w-0 items-center gap-2 sm:gap-3'>
            <img
              src={homeImage ?? clubPlaceholder}
              alt=''
              className='size-9 shrink-0 rounded-md bg-white object-contain p-1'
            />
            <span className='truncate text-sm font-semibold text-foreground'>
              {homeTeam?.name ?? 'Home team'}
            </span>
          </div>
          <div className='min-w-12 text-center'>
            {isPlayed ? (
              <p className='font-mono text-lg font-bold text-foreground'>
                {match.homeGoals} : {match.awayGoals}
              </p>
            ) : (
              <p className='text-xs font-semibold uppercase tracking-wide text-muted'>
                vs
              </p>
            )}
            {match.finishType === 'PENALTIES' &&
              match.homePenaltyGoals !== null &&
              match.awayPenaltyGoals !== null && (
                <p className='text-[10px] text-muted'>
                  pens {match.homePenaltyGoals}–{match.awayPenaltyGoals}
                </p>
              )}
          </div>
          <div className='flex min-w-0 items-center justify-end gap-2 text-right sm:gap-3'>
            <span className='truncate text-sm font-semibold text-foreground'>
              {awayTeam?.name ?? 'Away team'}
            </span>
            <img
              src={awayImage ?? clubPlaceholder}
              alt=''
              className='size-9 shrink-0 rounded-md bg-white object-contain p-1'
            />
          </div>
        </div>

        {match.stadium?.name && (
          <p className='mt-3 truncate border-t border-border pt-3 text-xs text-muted'>
            {match.stadium.name}
          </p>
        )}
      </article>
    </Link>
  );
};

export default FixtureMatchCard;
