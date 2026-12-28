import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useClubMatches } from '@/hooks/entities/club/useClubMatches.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import clubPlaceholder from '@/images/placeholders/club.png';
import competitionPlaceholder from '@/images/placeholders/competition.png';
import {
  ImageEntityType,
  MatchFinishType,
  MatchStatus,
} from '@/types/enums.ts';
import { CalendarX2 } from 'lucide-react';
import { Link } from 'react-router';

interface DashboardMatchesProps {
  clubId: number;
  matchesStatus: MatchStatus;
  title: string;
  notFoundMessage: string;
}

const DashboardMatches = ({
  title,
  clubId,
  matchesStatus,
  notFoundMessage,
}: DashboardMatchesProps) => {
  const { careerId } = useCareerContext();

  const { data, isLoading, isError } = useClubMatches(clubId, careerId);

  const { data: competitionImgs } = useImages(ImageEntityType.COMPETITIONS);
  const { data: clubImgs } = useImages(ImageEntityType.CLUBS);

  const matches = data?.filter((match) => match.status === matchesStatus);

  return (
    <section className='flex min-h-0 flex-col overflow-hidden rounded-xl border border-border bg-surface'>
      <div className='flex items-center justify-between border-b border-border px-5 py-4'>
        <h2 className='text-lg font-semibold'>{title}</h2>

        {matches && matches.length > 0 && (
          <span className='rounded-full bg-elevated px-2.5 py-1 text-xs font-medium text-muted'>
            {matches.length}
          </span>
        )}
      </div>

      {isLoading && (
        <div className='px-5 py-10 text-center text-sm text-muted'>
          Loading matches...
        </div>
      )}

      {isError && (
        <div className='px-5 py-10 text-center text-sm text-danger'>
          There was an error while loading the matches.
        </div>
      )}

      {!isLoading && !isError && matches?.length === 0 && (
        <div className='flex flex-col items-center justify-center px-5 py-10 text-center'>
          <CalendarX2 size={28} className='mb-3 text-muted' />
          <p className='text-sm text-muted'>{notFoundMessage}</p>
        </div>
      )}

      {!isLoading && !isError && matches && matches.length > 0 && (
        <ul className='max-h-105 divide-y divide-border overflow-y-auto'>
          {matches.map((match) => {
            const competitionImg = getEntityImage(
              competitionImgs,
              match.competition.id,
            );
            const homeClubImg = match.homeClub
              ? getEntityImage(clubImgs, match.homeClub.id)
              : undefined;
            const awayClubImg = match.awayClub
              ? getEntityImage(clubImgs, match.awayClub.id)
              : undefined;

            return (
              <li key={match.id}>
                <Link
                  to={`/matches/${match.id}`}
                  className='block px-5 py-4'
                >
                  <div className='mb-4 flex items-center justify-between'>
                    <div className='flex min-w-0 items-center gap-2'>
                      <div className='flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-white p-1'>
                        <img
                          src={competitionImg?.url ?? competitionPlaceholder}
                          alt={`${match.competition.name} logo`}
                          className='size-full object-contain'
                        />
                      </div>

                      <span className='truncate text-xs font-medium text-muted'>
                        {match.competition.name}
                      </span>
                    </div>

                    <span className='font-mono text-xs text-muted'>
                      {formatDate(match.date)}
                    </span>
                  </div>

                  <div className='mb-3 flex items-center justify-between'>
                    <span className='text-xs font-medium uppercase tracking-wide text-muted'>
                      {match.matchday
                        ? `Matchday ${match.matchday}`
                        : match.type.replaceAll('_', ' ')}
                    </span>
                  </div>

                  <div className='flex items-center justify-center gap-5'>
                    <div className='flex min-w-0 flex-1 items-center justify-end gap-3'>
                      <span className='truncate text-right text-sm font-medium'>
                        {match.homeClub?.name}
                      </span>

                      <div className='flex size-9 shrink-0 items-center justify-center rounded-md bg-white p-1'>
                        <img
                          src={homeClubImg?.url ?? clubPlaceholder}
                          alt={
                            match.homeClub ? `${match.homeClub.name} logo` : ''
                          }
                          className='size-full object-contain'
                        />
                      </div>
                    </div>

                    {match.status === MatchStatus.SCHEDULED ? (
                      <span className='shrink-0 rounded-md bg-elevated px-3 py-1.5 font-mono text-sm font-semibold text-muted'>
                        VS
                      </span>
                    ) : (
                      <div className='flex min-w-22.5 flex-col items-center gap-1'>
                        <span className='rounded-md bg-elevated px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted'>
                          {match.finishType?.replaceAll('_', ' ')}
                        </span>

                        <div className='flex items-center gap-2 font-mono text-2xl font-bold tabular-nums'>
                          <span
                            className={
                              match.homeGoals > match.awayGoals
                                ? 'text-success'
                                : 'text-foreground'
                            }
                          >
                            {match.homeGoals}
                          </span>

                          <span className='text-muted'>-</span>

                          <span
                            className={
                              match.awayGoals > match.homeGoals
                                ? 'text-success'
                                : 'text-foreground'
                            }
                          >
                            {match.awayGoals}
                          </span>
                        </div>

                        {match.finishType === MatchFinishType.PENALTIES && (
                          <span className='font-mono text-xs font-medium text-muted'>
                            {match.homePenaltyGoals} - {match.awayPenaltyGoals}{' '}
                            pen.
                          </span>
                        )}
                      </div>
                    )}

                    <div className='flex min-w-0 flex-1 items-center gap-3'>
                      <div className='flex size-9 shrink-0 items-center justify-center rounded-md bg-white p-1'>
                        <img
                          src={awayClubImg?.url ?? clubPlaceholder}
                          alt={
                            match.awayClub ? `${match.awayClub.name} logo` : ''
                          }
                          className='size-full object-contain'
                        />
                      </div>

                      <span className='truncate text-sm font-medium'>
                        {match.awayClub?.name}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
};

export default DashboardMatches;
