import { useQuery } from "@tanstack/react-query";
import { getTeams } from "../../services/models/teams.service";

export const useTeams = () => {
  return useQuery({
    queryKey: ["teams"],
    queryFn: getTeams,
  });
};
