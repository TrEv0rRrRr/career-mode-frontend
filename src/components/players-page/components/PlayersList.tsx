import type { Player } from '@/entities/player.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import PlayerElement from './PlayerElement.tsx';

interface PlayersListProps {
  players: Player[] | undefined;
  isLoading: boolean;
  isError: boolean;
}

const PlayersList = ({ players, isLoading, isError }: PlayersListProps) => {
  return (
    <EntityList
      entityName='players'
      entityArr={players}
      isLoading={isLoading}
      isError={isError}
    >
      {players?.map((player) => (
        <li
          key={player.id}
          className='cursor-pointer transition-colors hover:bg-elevated'
        >
          <PlayerElement player={player} />
        </li>
      ))}
    </EntityList>
  );
};

export default PlayersList;
