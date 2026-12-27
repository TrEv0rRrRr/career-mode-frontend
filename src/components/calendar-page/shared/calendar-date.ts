import type { Match } from '@/entities/match.ts';
import { MatchStatus } from '@/types/enums.ts';

export const getDateKey = (date: Date | string) => {
  const parsedDate = new Date(date);
  const year = parsedDate.getFullYear();
  const month = String(parsedDate.getMonth() + 1).padStart(2, '0');
  const day = String(parsedDate.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
};

export const getMonthLabel = (date: Date) =>
  new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' }).format(date);

export const getDefaultMonth = (matches: Match[] | undefined) => {
  if (!matches?.length) return new Date();

  const orderedMatches = [...matches].sort(
    (first, second) =>
      new Date(first.date).getTime() - new Date(second.date).getTime(),
  );
  const nextScheduledMatch = orderedMatches.find(
    (match) => match.status === MatchStatus.SCHEDULED,
  );
  const defaultMatch = nextScheduledMatch ?? orderedMatches.at(-1);

  return defaultMatch ? new Date(defaultMatch.date) : new Date();
};

export const getCalendarDays = (month: Date) => {
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
  const mondayOffset = (firstDay.getDay() + 6) % 7;
  const dayCount = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();
  const cellCount = Math.ceil((mondayOffset + dayCount) / 7) * 7;

  return Array.from({ length: cellCount }, (_, index) => {
    const date = new Date(
      month.getFullYear(),
      month.getMonth(),
      index - mondayOffset + 1,
    );

    return {
      date,
      isCurrentMonth: date.getMonth() === month.getMonth(),
      key: getDateKey(date),
    };
  });
};
