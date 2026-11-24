import { useQuery } from "@tanstack/react-query";
import { MatchesService } from "../../../services/models/matches.service.ts";
import { matchKeys } from "./match-keys.ts";

export const useMatch = (id: number) => {
  return useQuery({
    queryKey: matchKeys.detail(id),
    queryFn: () => MatchesService.getMatch(id),
  });
};
