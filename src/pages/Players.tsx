import PlayersList from '@/components/players-page/components/PlayersList.tsx';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';

const Players = () => {
  const { data: players, isLoading, isError } = usePlayers();

  return (
    <PlayersList players={players} isLoading={isLoading} isError={isError} />
  );
};

export default Players;
