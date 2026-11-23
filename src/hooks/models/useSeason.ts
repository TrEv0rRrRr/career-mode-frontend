import { useQuery } from "@tanstack/react-query";
import { getCurrentSeason } from "../../services/models/seasons.service.ts";

export const useSeasons = () => {
  return useQuery({
    queryKey: ["seasons"],
    queryFn: getCurrentSeason,
  });
};
