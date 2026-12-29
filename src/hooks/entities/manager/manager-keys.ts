export const managerKeys = {
  all: ['managers'] as const,

  detail: (id: number | undefined) => [...managerKeys.all, id] as const,

  clubHistory: (id: number | undefined, careerId: number | undefined) =>
    [...managerKeys.detail(id), 'club-history', careerId] as const,

  nationalTeamHistory: (id: number | undefined, careerId: number | undefined) =>
    [...managerKeys.detail(id), 'national-team-history', careerId] as const,
};
