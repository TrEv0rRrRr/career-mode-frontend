import type { TransferType } from '../types/enums.ts';
import type { Optional } from '../types/optional.ts';
import type { ClubSummary } from './club.ts';
import type { CompetitionSummary } from './competitions/competition.ts';

type PlayerTransferResponseDto = {
  id: number;
  name: string;
  nationality: string;
  face: string | null;
};

type TransfersResponse = {
  id: number;
  fee: number;
  date: string;
  type: TransferType;
  player: PlayerTransferResponseDto;
  fromClub: Optional<ClubSummary>;
  toClub: Optional<ClubSummary>;
};

class ClubSeasonStatsResponse {
  played!: number;
  wins!: number;
  draws!: number;
  losses!: number;
  gf!: number;
  ga!: number;
  gd!: number;
  club!: ClubSummary;
}

type CompetitionEditionsResponse = {
  id: number;
  competition: CompetitionSummary;
  winnerTeam: Optional<ClubSummary>;
};

export interface Season {
  id: number;
  code: string;
  notes: string | null;
  startDate: string;
  endDate: string;
  careerId: number;
  completed: boolean;
  transfers: TransfersResponse[];
  clubSeasonStats: ClubSeasonStatsResponse[];
  competitionEditions: CompetitionEditionsResponse[];
}

export type SeasonSummary = Omit<
  Season,
  'transfers' | 'clubSeasonStats' | 'competitionEditions'
>;
