import type { Player } from '@/entities/player.ts';
import PlayerElement from './PlayerElement.tsx';

interface PlayersListProps {
  players: Player[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const PlayersList = ({ players, isLoading, isError }: PlayersListProps) => {
  if (isLoading) return <p>Loading...</p>;

  if (isError) {
    return (
      <p className='text-danger'>
        There was an error while loading the players
      </p>
    );
  }

  if (!players?.length)
    return (
      <div className='rounded-xl border border-border bg-surface px-6 py-10 text-center'>
        <p className='font-medium'>No players found</p>
        <p className='mt-1 text-sm text-muted'>
          Try changing your search or filters.
        </p>
      </div>
    );

  return (
    <section>
      <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
        {players.map((player) => (
          <li
            key={player.id}
            className='cursor-pointer transition-colors hover:bg-elevated'
          >
            <PlayerElement player={player} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default PlayersList;
