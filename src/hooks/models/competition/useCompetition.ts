import { useQuery } from "@tanstack/react-query";
import { CompetitionsService } from "../../../services/models/competitions.service.ts";
import { competitionKeys } from "./competition-keys.ts";

export const useCompetition = () => {
  return useQuery({
    queryKey: competitionKeys.all,
    queryFn: CompetitionsService.getCompetitions,
  });
};
