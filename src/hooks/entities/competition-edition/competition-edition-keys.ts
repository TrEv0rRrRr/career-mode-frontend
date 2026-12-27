export const competitionEditionKeys = {
  all: ['competition-editions'] as const,

  current: (careerId: number | undefined) =>
    [...competitionEditionKeys.all, 'current', careerId] as const,

  detail: (id: number) => [...competitionEditionKeys.all, id] as const,

  matches: (id: number, careerId: number | undefined) =>
    [...competitionEditionKeys.detail(id), 'matches', careerId] as const,
};
