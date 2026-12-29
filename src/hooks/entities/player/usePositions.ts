import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { PlayersService } from '@/services/entities/players.service.ts';
import { useQuery } from '@tanstack/react-query';
import { playerKeys } from './player-keys.ts';

export const usePositions = (playerId: number | undefined) => {
  return useQuery({
    queryKey: playerKeys.position(playerId),
    queryFn: () => {
      if (playerId === undefined)
        throw new ValueIsRequiredException('Player ID');
      return PlayersService.getPlayerPositions(playerId);
    },
    enabled: playerId !== undefined,
  });
};
