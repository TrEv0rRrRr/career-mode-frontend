import type { CompetitionType } from '../../types/enums.ts';
import type { Optional } from '../../types/optional.ts';
import type { ParticipantTeam } from '../../types/participant-team.ts';
import type { ClubSummary } from '../club.ts';
import type { NationalTeamSummary } from '../national-team.ts';
import type { SeasonSummary } from '../season.ts';
import type { StadiumSummary } from '../stadium.ts';
import type { Competition } from './competition.ts';

export type ParticipantClub = ParticipantTeam & {
  club: ClubSummary;
};

export type ParticipantNationalTeam = ParticipantTeam & {
  nationalTeam: NationalTeamSummary;
};

interface BaseCompetitionEdition {
  id: number;
  season: SeasonSummary;
  finalStadium: Optional<StadiumSummary>;
}

export interface ClubCompetitionEdition extends BaseCompetitionEdition {
  competition: Competition & {
    type: Exclude<CompetitionType, CompetitionType.NATIONAL_TEAMS>;
  };

  winnerClub: Optional<ClubSummary>;
  runnerUpClub: Optional<ClubSummary>;
  participantClubs?: ParticipantClub[];
}

export interface NationalTeamCompetitionEdition extends BaseCompetitionEdition {
  competition: Competition & {
    type: CompetitionType.NATIONAL_TEAMS;
  };

  winnerNationalTeam: Optional<NationalTeamSummary>;
  runnerUpNationalTeam: Optional<NationalTeamSummary>;
  participantNationalTeams?: ParticipantNationalTeam[];
}

export type CompetitionEdition =
  | ClubCompetitionEdition
  | NationalTeamCompetitionEdition;
