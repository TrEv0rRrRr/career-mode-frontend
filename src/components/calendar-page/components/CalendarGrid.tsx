import type { Match } from '@/entities/match.ts';
import type { Image } from '@/entities/image.ts';
import { getCalendarDays, getDateKey } from '../shared/calendar-date.ts';
import CalendarMatch from '../shared/CalendarMatch.tsx';

interface CalendarGridProps {
  month: Date;
  matches: Match[];
  clubImages: Image[] | undefined;
  competitionImages: Image[] | undefined;
  nationalTeamImages: Image[] | undefined;
}

const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const CalendarGrid = ({
  month,
  matches,
  clubImages,
  competitionImages,
  nationalTeamImages,
}: CalendarGridProps) => {
  const days = getCalendarDays(month);
  const matchesByDate = new Map<string, Match[]>();

  matches.forEach((match) => {
    const dateKey = getDateKey(match.date);
    const dateMatches = matchesByDate.get(dateKey) ?? [];
    dateMatches.push(match);
    matchesByDate.set(dateKey, dateMatches);
  });

  return (
    <div className='overflow-hidden rounded-xl border border-border bg-surface'>
      <div className='grid grid-cols-7 border-b border-border bg-elevated'>
        {weekdays.map((weekday) => (
          <div
            key={weekday}
            className='px-1 py-3 text-center text-xs font-semibold text-muted sm:px-3'
          >
            <span className='sm:hidden'>{weekday.slice(0, 1)}</span>
            <span className='hidden sm:inline'>{weekday}</span>
          </div>
        ))}
      </div>
      <div className='grid grid-cols-7'>
        {days.map(({ date, isCurrentMonth, key }) => {
          const dayMatches = matchesByDate.get(key) ?? [];
          const isToday = getDateKey(new Date()) === key;

          return (
            <div
              key={key}
              className={`min-h-24 border-b border-r border-border p-1 sm:min-h-36 sm:p-2 ${
                isCurrentMonth ? '' : 'bg-background/50'
              }`}
            >
              <span
                className={`mb-1 flex size-6 items-center justify-center rounded-full text-xs ${
                  isToday
                    ? 'bg-primary font-bold text-primary-foreground'
                    : isCurrentMonth
                      ? 'text-foreground'
                      : 'text-muted/60'
                }`}
              >
                {date.getDate()}
              </span>
              <div className='space-y-1'>
                {dayMatches.slice(0, 2).map((match) => (
                  <CalendarMatch
                    key={match.id}
                    match={match}
                    clubImages={clubImages}
                    competitionImages={competitionImages}
                    nationalTeamImages={nationalTeamImages}
                    compact
                  />
                ))}
                {dayMatches.length > 2 && (
                  <p className='px-1 text-[10px] font-medium text-muted'>
                    +{dayMatches.length - 2} more
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
