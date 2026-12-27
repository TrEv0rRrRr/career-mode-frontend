import type { Match } from '@/entities/match.ts';
import type { Image } from '@/entities/image.ts';
import { CalendarX2 } from 'lucide-react';
import { getDateKey } from '../shared/calendar-date.ts';
import CalendarMatch from '../shared/CalendarMatch.tsx';

interface MonthListProps {
  matches: Match[];
  clubImages: Image[] | undefined;
  competitionImages: Image[] | undefined;
  nationalTeamImages: Image[] | undefined;
}

const MonthList = ({
  matches,
  clubImages,
  competitionImages,
  nationalTeamImages,
}: MonthListProps) => {
  const matchesByDate = new Map<string, Match[]>();

  matches.forEach((match) => {
    const dateKey = getDateKey(match.date);
    const dateMatches = matchesByDate.get(dateKey) ?? [];
    dateMatches.push(match);
    matchesByDate.set(dateKey, dateMatches);
  });

  if (matchesByDate.size === 0) {
    return (
      <div className='flex flex-col items-center rounded-xl border border-border bg-surface px-5 py-14 text-center'>
        <CalendarX2 size={30} className='mb-3 text-muted' aria-hidden='true' />
        <h3 className='font-semibold text-foreground'>No matches this month</h3>
        <p className='mt-1 text-sm text-muted'>
          Try another month to see the fixtures.
        </p>
      </div>
    );
  }

  return (
    <div className='space-y-5'>
      {[...matchesByDate.entries()].map(([dateKey, dateMatches]) => (
        <section
          key={dateKey}
          aria-label={new Intl.DateTimeFormat('en', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
          }).format(new Date(dateMatches[0].date))}
        >
          <h3 className='mb-2 text-sm font-semibold text-foreground'>
            {new Intl.DateTimeFormat('en', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
            }).format(new Date(dateMatches[0].date))}
          </h3>
          <div className='space-y-2'>
            {dateMatches.map((match) => (
              <CalendarMatch
                key={match.id}
                match={match}
                clubImages={clubImages}
                competitionImages={competitionImages}
                nationalTeamImages={nationalTeamImages}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default MonthList;
