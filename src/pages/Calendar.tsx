import CalendarGrid from '@/components/calendar-page/components/CalendarGrid.tsx';
import MonthList from '@/components/calendar-page/components/MonthList.tsx';
import CalendarToolbar from '@/components/calendar-page/shared/CalendarToolbar.tsx';
import { getDefaultMonth } from '@/components/calendar-page/shared/calendar-date.ts';
import type { CalendarView } from '@/components/calendar-page/shared/ui/CalendarViewToggle';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useClubMatches } from '@/hooks/entities/club/useClubMatches.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { ImageEntityType } from '@/types/enums.ts';
import { CalendarDays } from 'lucide-react';
import { useMemo, useState } from 'react';

const Calendar = () => {
  const { career, careerId, isLoading: isCareerLoading } = useCareerContext();

  const {
    data: matches,
    isLoading,
    isError,
  } = useClubMatches(career?.clubId, careerId);

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: competitionImages } = useImages(ImageEntityType.COMPETITIONS);

  const { data: nationalTeamImages } = useImages(
    ImageEntityType.NATIONAL_TEAMS,
  );

  const [selectedMonth, setSelectedMonth] = useState<Date | null>(null);

  const [view, setView] = useState<CalendarView>('grid');

  const visibleMonth = useMemo(
    () => selectedMonth ?? getDefaultMonth(matches),
    [matches, selectedMonth],
  );

  const monthMatches = useMemo(
    () =>
      (matches ?? [])
        .filter((match) => {
          const date = new Date(match.date);
          return (
            date.getFullYear() === visibleMonth.getFullYear() &&
            date.getMonth() === visibleMonth.getMonth()
          );
        })
        .sort(
          (first, second) =>
            new Date(first.date).getTime() - new Date(second.date).getTime(),
        ),
    [matches, visibleMonth],
  );

  const isPageLoading = isCareerLoading || isLoading;

  return (
    <div className='flex w-full flex-col gap-6'>
      <header className='flex items-center gap-4 border-b border-border pb-6'>
        <CalendarDays
          size={28}
          className='shrink-0 text-primary'
          aria-hidden='true'
        />
        <div>
          <p className='text-xs font-semibold uppercase tracking-[0.16em] text-primary'>
            Fixtures
          </p>
          <h1 className='mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-3xl'>
            Calendar
          </h1>
          <p className='mt-1 text-sm text-muted'>
            Browse your career matches by month.
          </p>
        </div>
      </header>

      <CalendarToolbar
        month={visibleMonth}
        view={view}
        onMonthChange={setSelectedMonth}
        onViewChange={setView}
      />

      {isPageLoading && (
        <div className='rounded-xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Loading calendar...
        </div>
      )}

      {!isPageLoading && isError && (
        <p
          role='alert'
          className='rounded-xl border border-danger/20 bg-danger/5 px-5 py-8 text-center text-sm text-danger'
        >
          Unable to load the calendar. Please try again.
        </p>
      )}

      {!isPageLoading && !isError && !career && (
        <div className='rounded-xl border border-border bg-surface px-5 py-12 text-center text-sm text-muted'>
          Select a career to see its calendar.
        </div>
      )}

      {!isPageLoading && !isError && career && (
        <>
          {view === 'grid' ? (
            <div className='space-y-3'>
              {monthMatches.length === 0 && (
                <p className='text-sm text-muted'>
                  No matches scheduled for this month.
                </p>
              )}
              <CalendarGrid
                month={visibleMonth}
                matches={monthMatches}
                clubImages={clubImages}
                competitionImages={competitionImages}
                nationalTeamImages={nationalTeamImages}
              />
            </div>
          ) : (
            <MonthList
              matches={monthMatches}
              clubImages={clubImages}
              competitionImages={competitionImages}
              nationalTeamImages={nationalTeamImages}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Calendar;
