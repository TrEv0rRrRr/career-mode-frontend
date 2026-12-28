import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { MatchesService } from '@/services/entities/matches.service.ts';
import { useQuery } from '@tanstack/react-query';
import { matchKeys } from './match-keys.ts';

export const useMatch = (
  matchId: number | undefined,
  careerId: number | undefined,
) => {
  return useQuery({
    queryKey: matchKeys.detail(matchId, careerId),
    queryFn: () => {
      if (careerId === undefined)
        throw new ValueIsRequiredException('Career ID');
      if (matchId === undefined) throw new ValueIsRequiredException('Match ID');
      return MatchesService.getMatch(matchId, careerId);
    },
    enabled: matchId !== undefined && careerId !== undefined,
  });
};
