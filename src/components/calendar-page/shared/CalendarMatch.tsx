import type { Image } from '@/entities/image.ts';
import type { Match } from '@/entities/match.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import competitionPlaceholder from '@/images/placeholders/competition.png';
import {
  default as clubPlaceholder,
  default as nationalTeamPlaceholder,
} from '@/images/placeholders/team.png';
import { MatchStatus } from '@/types/enums.ts';
import { Link } from 'react-router';

interface CalendarMatchProps {
  match: Match;
  clubImages: Image[] | undefined;
  competitionImages: Image[] | undefined;
  nationalTeamImages: Image[] | undefined;
  compact?: boolean;
}

const CalendarMatch = ({
  match,
  clubImages,
  competitionImages,
  nationalTeamImages,
  compact = false,
}: CalendarMatchProps) => {
  const homeTeam = match.homeClub ?? match.homeNationalTeam;

  const awayTeam = match.awayClub ?? match.awayNationalTeam;

  const homeTeamImages = match.homeClub ? clubImages : nationalTeamImages;

  const awayTeamImages = match.awayClub ? clubImages : nationalTeamImages;

  const homeTeamPlaceholder = match.homeClub
    ? clubPlaceholder
    : nationalTeamPlaceholder;

  const awayTeamPlaceholder = match.awayClub
    ? clubPlaceholder
    : nationalTeamPlaceholder;

  const homeImage = homeTeam
    ? getEntityImage(homeTeamImages, homeTeam.id)
    : undefined;

  const awayImage = awayTeam
    ? getEntityImage(awayTeamImages, awayTeam.id)
    : undefined;

  const competitionImage = getEntityImage(
    competitionImages,
    match.competition.id,
  );

  const isPlayed = match.status === MatchStatus.PLAYED;

  if (compact) {
    return (
      <Link to={`/matches/${match.id}`}>
        <article className='rounded-md border border-border bg-background p-2'>
          <div className='mb-1 flex min-w-0 items-center gap-1.5'>
            <img
              src={competitionImage?.url ?? competitionPlaceholder}
              alt=''
              className='size-4 shrink-0 object-contain'
            />
            <span className='truncate text-[10px] font-medium text-muted'>
              {match.competition.name}
            </span>
          </div>
          <div className='flex items-center justify-between gap-1 text-[11px]'>
            <span className='min-w-0 truncate text-foreground'>
              {homeTeam?.name ?? 'TBD'}
            </span>
            <span className='shrink-0 font-mono font-semibold text-foreground'>
              {isPlayed ? `${match.homeGoals}-${match.awayGoals}` : 'vs'}
            </span>
            <span className='min-w-0 truncate text-right text-foreground'>
              {awayTeam?.name ?? 'TBD'}
            </span>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link to={`/matches/${match.id}`}>
      <article className='flex items-center gap-3 rounded-lg border border-border bg-background p-3 sm:gap-4 sm:p-4'>
        <div className='flex size-9 shrink-0 items-center justify-center rounded-lg bg-white p-1.5'>
          <img
            src={competitionImage?.url ?? competitionPlaceholder}
            alt={`${match.competition.name} logo`}
            className='size-full object-contain'
          />
        </div>

        <div className='min-w-0 flex-1'>
          <p className='truncate text-xs font-medium text-muted'>
            {match.competition.name}
          </p>
          <div className='mt-2 flex items-center gap-2 sm:gap-3'>
            <div className='flex min-w-0 flex-1 items-center justify-end gap-2'>
              <span className='truncate text-right text-sm font-medium text-foreground'>
                {homeTeam?.name ?? 'TBD'}
              </span>
              <img
                src={homeImage?.url ?? homeTeamPlaceholder}
                alt=''
                className='size-7 shrink-0 object-contain'
              />
            </div>
            <span className='shrink-0 rounded-md bg-elevated px-2 py-1 font-mono text-xs font-semibold text-foreground'>
              {isPlayed ? `${match.homeGoals} - ${match.awayGoals}` : 'VS'}
            </span>
            <div className='flex min-w-0 flex-1 items-center gap-2'>
              <img
                src={awayImage?.url ?? awayTeamPlaceholder}
                alt=''
                className='size-7 shrink-0 object-contain'
              />
              <span className='truncate text-sm font-medium text-foreground'>
                {awayTeam?.name ?? 'TBD'}
              </span>
            </div>
          </div>
        </div>
        <span
          className={`hidden shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase sm:inline-flex ${
            isPlayed
              ? 'bg-success/10 text-success'
              : 'bg-primary/10 text-primary'
          }`}
        >
          {isPlayed ? 'Played' : 'Scheduled'}
        </span>
      </article>
    </Link>
  );
};

export default CalendarMatch;
