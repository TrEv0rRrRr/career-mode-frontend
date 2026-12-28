export const competitionEditionKeys = {
  all: ['competition-editions'] as const,

  current: (careerId: number | undefined) =>
    [...competitionEditionKeys.all, 'current', careerId] as const,

  detail: (id: number | undefined, careerId: number | undefined) =>
    [...competitionEditionKeys.all, id, careerId] as const,

  matches: (id: number | undefined, careerId: number | undefined) =>
    [...competitionEditionKeys.detail(id, careerId), 'matches'] as const,

  leagueStandings: (id: number | undefined, careerId: number | undefined) => [
    ...competitionEditionKeys.detail(id, careerId),
    'league-standings',
  ],
};
