import { ClubsService } from "@/services/models/clubs.service.ts";
import { useQuery } from "@tanstack/react-query";
import { clubKeys } from "./club-keys.ts";

export const useClubs = () => {
  return useQuery({
    queryKey: clubKeys.all,
    queryFn: ClubsService.getClubs,
  });
};
