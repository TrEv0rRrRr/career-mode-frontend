import { ChevronLeft, ChevronRight } from 'lucide-react';
import CalendarViewToggle, {
  type CalendarView,
} from '../ui/CalendarViewToggle.tsx';
import { getMonthLabel } from './calendar-date.ts';

interface CalendarToolbarProps {
  month: Date;
  view: CalendarView;
  onMonthChange: (month: Date) => void;
  onViewChange: (view: CalendarView) => void;
}

const CalendarToolbar = ({
  month,
  view,
  onMonthChange,
  onViewChange,
}: CalendarToolbarProps) => {
  const changeMonth = (amount: number) => {
    onMonthChange(new Date(month.getFullYear(), month.getMonth() + amount, 1));
  };

  return (
    <div className='flex flex-col gap-4 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between'>
      <div className='flex items-center gap-3'>
        <div className='flex items-center rounded-lg border border-border bg-background'>
          <button
            type='button'
            aria-label='Previous month'
            onClick={() => changeMonth(-1)}
            className='flex size-10 items-center justify-center text-muted transition-colors cursor-pointer hover:text-foreground'
          >
            <ChevronLeft size={18} aria-hidden='true' />
          </button>
          <h2 className='min-w-36 px-2 text-center text-sm font-semibold capitalize text-foreground'>
            {getMonthLabel(month)}
          </h2>
          <button
            type='button'
            aria-label='Next month'
            onClick={() => changeMonth(1)}
            className='flex size-10 items-center justify-center text-muted transition-colors cursor-pointer hover:text-foreground'
          >
            <ChevronRight size={18} aria-hidden='true' />
          </button>
        </div>
        <button
          type='button'
          onClick={() => onMonthChange(new Date())}
          className='text-sm font-medium text-primary cursor-pointer hover:underline'
        >
          Today
        </button>
      </div>

      <CalendarViewToggle view={view} onChange={onViewChange} />
    </div>
  );
};

export default CalendarToolbar;
