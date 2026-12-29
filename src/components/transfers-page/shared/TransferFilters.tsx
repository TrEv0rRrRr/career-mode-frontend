import { TRANSFER_TYPE_LABELS } from '@/constants/transfer-type.constants.ts';
import { TransferType } from '@/types/enums.ts';
import { Search } from 'lucide-react';

export type TransferDirection = 'all' | 'arrivals' | 'departures';
export type TransferTypeFilter = 'all' | TransferType;

const isTransferType = (value: string): value is TransferType =>
  Object.values(TransferType).some((type) => type === value);

export interface TransferSeasonOption {
  id: number;
  label: string;
}

export interface TransferTeamOption {
  id: number;
  label: string;
}

interface TransferFiltersProps {
  teamId: string;
  teams: TransferTeamOption[];
  onTeamChange: (teamId: string) => void;
  transferType: TransferTypeFilter;
  onTransferTypeChange: (type: TransferTypeFilter) => void;
  direction: TransferDirection;
  onDirectionChange: (direction: TransferDirection) => void;
  seasonId: string;
  seasons: TransferSeasonOption[];
  onSeasonChange: (seasonId: string) => void;
  playerName: string;
  onPlayerNameChange: (playerName: string) => void;
}

const TransferFilters = ({
  teamId,
  teams,
  onTeamChange,
  transferType,
  onTransferTypeChange,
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
    <label className='flex flex-col gap-1.5 rounded-lg border border-primary/20 bg-primary/5 p-3 text-xs font-semibold text-foreground sm:col-span-2 xl:col-span-3'>
      Team
      <select
        value={teamId}
        onChange={(event) => onTeamChange(event.target.value)}
        className='h-10 rounded-lg border border-border bg-background px-3 text-sm font-medium text-foreground outline-none focus:border-primary'
      >
        <option value='all'>All teams</option>
        {teams.map((team) => (
          <option key={team.id} value={String(team.id)}>
            {team.label}
          </option>
        ))}
      </select>
      <span className='text-[11px] font-normal text-muted'>
        Choose a club to scope arrivals and departures to that team.
      </span>
    </label>

    <label className='flex flex-col gap-1.5 text-xs font-medium text-muted'>
      Transfer type
      <select
        value={transferType}
        onChange={(event) => {
          const value = event.target.value;
          if (value === 'all') {
            onTransferTypeChange('all');
          } else if (isTransferType(value)) {
            onTransferTypeChange(value);
          }
        }}
        className='h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary'
      >
        <option value='all'>All types</option>
        {Object.values(TransferType).map((type) => (
          <option key={type} value={type}>
            {TRANSFER_TYPE_LABELS[type]}
          </option>
        ))}
      </select>
    </label>

    <label className='flex flex-col gap-1.5 text-xs font-medium text-muted'>
      Direction
      <select
        value={direction}
        onChange={(event) =>
          onDirectionChange(event.target.value as TransferDirection)
        }
        disabled={teamId === 'all'}
        className='h-10 rounded-lg border border-border bg-background px-3 text-sm text-foreground outline-none focus:border-primary disabled:cursor-not-allowed disabled:opacity-50'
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
