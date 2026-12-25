import type { Player } from '@/entities/player.ts';
import EntityList from '@/shared/components/EntityList.tsx';
import type { EntityListProps } from '@/types/entity.ts';
import PlayerElement from './PlayerElement.tsx';

type PlayersListProps = EntityListProps & {
  players: Player[] | undefined;
};

const PlayersList = ({
  players,
  isLoading,
  isError,
  entityName,
}: PlayersListProps) => {
  return (
    <EntityList
      entityName={entityName}
      entityArr={players}
      isLoading={isLoading}
      isError={isError}
    >
      <ul className='flex flex-col divide-y divide-border overflow-hidden rounded-xl border border-border bg-surface'>
        {players?.map((player) => (
          <li
            key={player.id}
            className='cursor-pointer transition-colors hover:bg-elevated'
          >
            <PlayerElement player={player} />
          </li>
        ))}
      </ul>
    </EntityList>
  );
};

export default PlayersList;
