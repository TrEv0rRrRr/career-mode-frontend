import type {
  MatchFinishType,
  MatchLeg,
  MatchStatus,
  MatchType,
} from '../types/enums.ts';
import type { ClubSummary } from './club.ts';
import type { CompetitionSummary } from './competitions/competition.ts';
import type { NationalTeamSummary } from './national-team.ts';
import type { StadiumSummary } from './stadium.ts';

export interface Match {
  id: number;
  date: string;
  homeGoals: number;
  awayGoals: number;
  status: MatchStatus;
  stadium: StadiumSummary;
  competition: CompetitionSummary;
  matchday: number | null;
  homePenaltyGoals: number | null;
  awayPenaltyGoals: number | null;
  leg: MatchLeg | null;
  tieId: number | null;
  homeClubId: number | null;
  awayClubId: number | null;
  winnerClubId: number | null;
  homeNationalTeamId: number | null;
  awayNationalTeamId: number | null;
  winnerNationalTeamId: number | null;
  competitionEditionId: number;
  homeClub: ClubSummary | null;
  awayClub: ClubSummary | null;
  homeNationalTeam: NationalTeamSummary | null;
  awayNationalTeam: NationalTeamSummary | null;
  type: MatchType;
  finishType: MatchFinishType | null;
}

export interface MatchWithTie {
  tieId: number;
  knockoutRoundId: number;
  matches: Match[];
}
