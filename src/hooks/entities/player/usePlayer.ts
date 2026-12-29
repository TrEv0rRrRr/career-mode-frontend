import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { PlayersService } from '@/services/entities/players.service.ts';
import { useQuery } from '@tanstack/react-query';
import { playerKeys } from './player-keys.ts';

export const usePlayer = (
  playerId: number | undefined,
  careerId: number | undefined,
) => {
  const playerQuery = useQuery({
    queryKey: playerKeys.detail(playerId),
    queryFn: () => {
      if (playerId === undefined)
        throw new ValueIsRequiredException('Player ID');
      return PlayersService.getPlayerById(playerId);
    },
    enabled: playerId !== undefined,
  });

  const clubHistoryQuery = useQuery({
    queryKey: playerKeys.clubHistory(playerId, careerId),
    queryFn: () => {
      if (playerId === undefined)
        throw new ValueIsRequiredException('Player ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return PlayersService.getClubHistory(playerId, careerId);
    },
    enabled: playerId !== undefined && careerId !== undefined,
  });

  const callUpHistory = useQuery({
    queryKey: playerKeys.callUpHistory(playerId, careerId),
    queryFn: () => {
      if (playerId === undefined)
        throw new ValueIsRequiredException('Player ID');
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      return PlayersService.getCallUpHistory(playerId, careerId);
    },
    enabled: playerId !== undefined && careerId !== undefined,
  });

  return {
    player: playerQuery.data,
    clubHistory: clubHistoryQuery.data,
    callUpHistory: callUpHistory.data,
    isLoading:
      playerQuery.isLoading ||
      clubHistoryQuery.isLoading ||
      callUpHistory.isLoading,
    isError:
      playerQuery.isError || clubHistoryQuery.isError || callUpHistory.isError,
  };
};
