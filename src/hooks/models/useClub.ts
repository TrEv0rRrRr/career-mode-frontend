import { useQuery } from "@tanstack/react-query";
import { getClubs } from "../../services/models/clubs.service.ts";

export const useClubs = () => {
  return useQuery({
    queryKey: ["clubs"],
    queryFn: getClubs,
  });
};
