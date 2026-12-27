import { CalendarDays, List } from 'lucide-react';

export type CalendarView = 'list' | 'grid';

interface CalendarViewToggleProps {
  view: CalendarView;
  onChange: (view: CalendarView) => void;
}

const CalendarViewToggle = ({ view, onChange }: CalendarViewToggleProps) => (
  <div
    role='group'
    aria-label='Calendar view'
    className='flex items-center rounded-lg border border-border bg-background p-1'
  >
    <button
      type='button'
      aria-pressed={view === 'list'}
      onClick={() => onChange('list')}
      className={`flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium cursor-pointer transition-colors ${
        view === 'list'
          ? 'bg-primary text-primary-foreground'
          : 'text-muted hover:text-foreground'
      }`}
    >
      <List size={16} aria-hidden='true' />
      <span className='hidden sm:inline'>List</span>
    </button>
    <button
      type='button'
      aria-pressed={view === 'grid'}
      onClick={() => onChange('grid')}
      className={`flex h-9 items-center gap-2 rounded-md px-3 text-sm font-medium cursor-pointer transition-colors ${
        view === 'grid'
          ? 'bg-primary text-primary-foreground'
          : 'text-muted hover:text-foreground'
      }`}
    >
      <CalendarDays size={16} aria-hidden='true' />
      <span className='hidden sm:inline'>Calendar</span>
    </button>
  </div>
);

export default CalendarViewToggle;
