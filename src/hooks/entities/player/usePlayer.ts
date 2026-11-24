import { PlayersService } from '@/services/entities/players.service.ts';
import { useQuery } from '@tanstack/react-query';
import { playerKeys } from './player-keys.ts';

export const usePlayers = () => {
  useQuery({
    queryKey: playerKeys.all,
    queryFn: PlayersService.getPlayers,
  });
};
