import { Search } from 'lucide-react';

export type TransferDirection = 'all' | 'arrivals' | 'departures';

export interface TransferSeasonOption {
  id: number;
  label: string;
}

interface TransferFiltersProps {
  direction: TransferDirection;
  onDirectionChange: (direction: TransferDirection) => void;
  seasonId: string;
  seasons: TransferSeasonOption[];
  onSeasonChange: (seasonId: string) => void;
  playerName: string;
  onPlayerNameChange: (playerName: string) => void;
}

const TransferFilters = ({
  direction,
  onDirectionChange,
  seasonId,
  seasons,
  onSeasonChange,
  playerName,
  onPlayerNameChange,
}: TransferFiltersProps) => (
  <section
    aria-label='Filter transfers'
    className='grid gap-3 rounded-xl border border-border bg-surface p-4 sm:grid-cols-2 xl:grid-cols-3'
  >
    <label className='flex flex-col gap-1.5 text-xs font-medium text-muted'>
      Direction
      <select
        value={direction}
        onChange={(event) =>
          onDirectionChange(event.target.value as TransferDirection)
        }
        className='h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary'
      >
        <option value='all'>All transfers</option>
        <option value='arrivals'>Arrivals</option>
        <option value='departures'>Departures</option>
      </select>
    </label>

    <label className='flex flex-col gap-1.5 text-xs font-medium text-muted'>
      Season
      <select
        value={seasonId}
        onChange={(event) => onSeasonChange(event.target.value)}
        className='h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary'
      >
        <option value='all'>All seasons</option>
        {seasons.map((season) => (
          <option key={season.id} value={String(season.id)}>
            {season.label}
          </option>
        ))}
      </select>
    </label>

    <label className='flex flex-col gap-1.5 text-xs font-medium text-muted sm:col-span-2 xl:col-span-1'>
      Player
      <span className='relative'>
        <Search
          size={16}
          aria-hidden='true'
          className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2'
        />
        <input
          type='search'
          value={playerName}
          onChange={(event) => onPlayerNameChange(event.target.value)}
          placeholder='Search player'
          className='h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted focus:border-primary'
        />
      </span>
    </label>
  </section>
);

export default TransferFilters;
