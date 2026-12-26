export enum PreferredFoot {
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

export enum CompetitionType {
  LEAGUE = 'LEAGUE',
  CUP = 'CUP',
  SUPER_CUP = 'SUPER_CUP',
  INTERNATIONAL = 'INTERNATIONAL',
  NATIONAL_TEAMS = 'NATIONAL_TEAMS',
}

export enum TransferType {
  TRANSFER = 'TRANSFER',
  LOAN = 'LOAN',
  FREE_AGENT = 'FREE_AGENT',
  YOUTH_PROMOTION = 'YOUTH_PROMOTION',
}

export enum MatchStatus {
  SCHEDULED = 'SCHEDULED',
  PLAYED = 'PLAYED',
}

export enum MatchType {
  LEAGUE = 'LEAGUE',
  GROUP_STAGE = 'GROUP_STAGE',
  ROUND_OF_32 = 'ROUND_OF_32',
  ROUND_OF_16 = 'ROUND_OF_16',
  QUARTER_FINAL = 'QUARTER_FINAL',
  SEMI_FINAL = 'SEMI_FINAL',
  THIRD_PLACE = 'THIRD_PLACE',
  FINAL = 'FINAL',
}

export enum MatchFinishType {
  REGULAR_TIME = 'REGULAR_TIME',
  EXTRA_TIME = 'EXTRA_TIME',
  PENALTIES = 'PENALTIES',
}

export enum CompetitionFormat {
  LEAGUE = 'LEAGUE',
  KNOCKOUT = 'KNOCKOUT',
  GROUPS_AND_KNOCKOUT = 'GROUPS_AND_KNOCKOUT',
  SUPER_CUP = 'SUPER_CUP',
}

export enum MatchLeg {
  FIRST = 'FIRST',
  SECOND = 'SECOND',
}

export enum Confederation {
  UEFA = 'UEFA',
  CONMEBOL = 'CONMEBOL',
  CONCACAF = 'CONCACAF',
  AFC = 'AFC',
  CAF = 'CAF',
  OFC = 'OFC',
}

export enum ImageEntityType {
  PLAYERS = 'PLAYERS',
  CLUBS = 'CLUBS',
  NATIONAL_TEAMS = 'NATIONAL_TEAMS',
  COMPETITIONS = 'COMPETITIONS',
  STADIUMS = 'STADIUMS',
  MANAGERS = 'MANAGERS',
  COUNTRIES = 'COUNTRIES',
}

export enum UserRole {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

export enum PlayerPositionLearningProgress {
  STARTING = 'STARTING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
}

export enum CareerState {
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
}
