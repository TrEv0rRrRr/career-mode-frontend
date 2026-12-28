import { IdIsRequiredException } from '@/exceptions/id-is-required.exception.ts';
import { PlayersService } from '@/services/entities/players.service.ts';
import { useQuery } from '@tanstack/react-query';
import { playerKeys } from './player-keys.ts';

export const usePlayer = (playerId: number | undefined) => {
  return useQuery({
    queryKey: playerKeys.detail(playerId),
    queryFn: () => {
      if (playerId === undefined) throw new IdIsRequiredException('Player ID');
      return PlayersService.getPlayerById(playerId);
    },
    enabled: playerId !== undefined,
  });
};
