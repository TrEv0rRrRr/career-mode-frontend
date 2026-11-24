import { useQuery } from "@tanstack/react-query";
import { SeasonsService } from "../../../services/models/seasons.service.ts";
import { seasonKeys } from "./season-keys.ts";

export const useSeasons = () => {
  return useQuery({
    queryKey: seasonKeys.current(),
    queryFn: SeasonsService.getCurrent,
  });
};
