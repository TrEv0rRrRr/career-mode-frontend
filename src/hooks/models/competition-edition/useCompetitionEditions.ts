import { useQuery } from "@tanstack/react-query";
import { CompetitionEditionsService } from "../../../services/models/competition-editions.service.ts";
import { competitionEditionKeys } from "./competition-edition-keys.ts";

export function useCompetitionEditions() {
  return useQuery({
    queryKey: competitionEditionKeys.current(),
    queryFn: CompetitionEditionsService.getCurrent,
  });
}
