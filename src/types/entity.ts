import type { Club } from '@/entities/club.ts';
import type { Competition } from '@/entities/competitions/competition.ts';
import type { Manager } from '@/entities/manager.ts';
import type { Match } from '@/entities/match.ts';
import type { NationalTeam } from '@/entities/national-team.ts';
import type { Player } from '@/entities/player.ts';
import type { Stadium } from '@/entities/stadium.ts';
import type { Transfer } from '@/entities/transfer.ts';

export type Entity =
  | Player
  | Club
  | NationalTeam
  | Competition
  | Manager
  | Transfer
  | Match
  | Stadium
  | undefined;

export type EntityArr =
  | Player[]
  | Club[]
  | NationalTeam[]
  | Stadium[]
  | Competition[]
  | Manager[]
  | undefined;

export type EntityListProps = {
  isLoading: boolean;
  isError: boolean;
  entityName: string;
};
