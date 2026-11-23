import type { Optional } from "../../types/optional.ts";
import type { ParticipantTeam } from "../../types/participant-team.ts";
import type { ClubSummary } from "../club.ts";
import type { NationalTeamSummary } from "../national-team.ts";
import type { CompetitionSummary } from "./competition.ts";

export type ParticipantClub = ParticipantTeam & {
  club: ClubSummary;
};

export type ParticipantNationalTeam = ParticipantTeam & {
  nationalTeam: NationalTeamSummary;
};

export interface CompetitionEdition {
  id: number;
  season: string;
  competition: CompetitionSummary;
  finalStadium: {
    id: number | null | undefined;
    name: string | null | undefined;
    image: string | null | undefined;
    country: string | null | undefined;
  };
  winnerTeam: Optional<ClubSummary>;
  runnerUpTeam: Optional<ClubSummary>;
  participantClubs?: ParticipantClub[];
  participantNationalTeams?: ParticipantNationalTeam[];
}
