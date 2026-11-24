import { MatchesService } from "@/services/models/matches.service.ts";
import { useQuery } from "@tanstack/react-query";
import { matchKeys } from "./match-keys.ts";

export const useMatch = (id: number) => {
  return useQuery({
    queryKey: matchKeys.detail(id),
    queryFn: () => MatchesService.getMatch(id),
  });
};
