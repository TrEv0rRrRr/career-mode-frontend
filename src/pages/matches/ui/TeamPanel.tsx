import type { ClubSummary } from '@/entities/club.ts';
import type { NationalTeamSummary } from '@/entities/national-team.ts';
import { Trophy } from 'lucide-react';
import { Link } from 'react-router';

type MatchTeam = ClubSummary | NationalTeamSummary;

interface TeamPanelProps {
  team: MatchTeam | null;
  imageUrl: string | undefined;
  placeholderUrl: string;
  side: 'home' | 'away';
  winner: boolean;
}

const TeamPanel = ({
  team,
  imageUrl,
  placeholderUrl,
  side,
  winner,
}: TeamPanelProps) => (
  <Link to={`/clubs/${team?.id}`}>
    <div className='flex min-w-0 flex-col items-center gap-4 text-center'>
      <div
        className={`relative flex size-28 items-center justify-center rounded-2xl border bg-background/80 p-4 shadow-sm sm:size-36 ${
          winner ? 'border-primary/50 ring-2 ring-primary/15' : 'border-border'
        }`}
      >
        <img
          src={imageUrl ?? placeholderUrl}
          alt={team ? `${team.name} crest` : ''}
          className='size-full object-contain'
        />
        {winner && (
          <span className='absolute -right-2 -top-2 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground shadow'>
            <Trophy size={14} aria-hidden='true' />
          </span>
        )}
      </div>
      <div className='min-w-0'>
        <p className='text-[10px] font-semibold uppercase tracking-[0.16em] text-muted'>
          {side === 'home' ? 'Home' : 'Away'}
        </p>
        <h2 className='mt-1 wrap-break-word text-lg font-bold leading-tight text-foreground sm:text-2xl'>
          {team?.name ?? 'To be determined'}
        </h2>
      </div>
    </div>
  </Link>
);

export default TeamPanel;
