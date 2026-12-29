import type { ClubSquad } from '@/entities/club.ts';
import PlayerElement from '@/components/players-page/components/PlayerElement.tsx';
import OfficePanel from '../shared/OfficePanel.tsx';
import { Users } from 'lucide-react';

interface OfficeSquadSectionProps {
  squad: ClubSquad[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const OfficeSquadSection = ({
  squad,
  isLoading,
  isError,
}: OfficeSquadSectionProps) => (
  <OfficePanel
    titleId='squad-heading'
    eyebrow='Squad'
    title='Player roster'
    Icon={Users}
    trailing={
      squad &&
      !isError && (
        <span className='rounded-full bg-elevated px-3 py-1 text-xs font-medium text-muted'>
          {squad.length}
        </span>
      )
    }
  >
    {isLoading && (
      <p className='mt-4 rounded-xl border border-border bg-background px-4 py-8 text-center text-sm text-muted'>
        Loading squad...
      </p>
    )}
    {isError && (
      <p
        role='alert'
        className='mt-4 rounded-xl border border-danger/20 bg-danger/5 px-4 py-6 text-center text-sm text-danger'
      >
        Unable to load your club's squad.
      </p>
    )}
    {!isLoading && !isError && squad?.length === 0 && (
      <p className='mt-4 rounded-xl border border-border bg-background px-4 py-8 text-center text-sm text-muted'>
        No players are registered with your club yet.
      </p>
    )}
    {!isLoading && !isError && squad && squad.length > 0 && (
      <ul className='mt-4 max-h-96 space-y-2 overflow-y-auto'>
        {squad.map((member) => (
          <li key={member.id}>
            <PlayerElement
              player={member.player}
              jerseyNumber={member.jerseyNumber}
              startDate={member.startDate}
            />
          </li>
        ))}
      </ul>
    )}
  </OfficePanel>
);

export default OfficeSquadSection;
