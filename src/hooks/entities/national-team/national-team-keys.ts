export const nationalTeamKeys = {
  all: ['national-teams'] as const,

  detail: (id: number | undefined) => [...nationalTeamKeys.all, id] as const,

  squad: (id: number | undefined, careerId: number | undefined) =>
    [...nationalTeamKeys.detail(id), 'squad', careerId] as const,

  matches: (id: number | undefined, careerId: number | undefined) =>
    [...nationalTeamKeys.detail(id), 'matches', careerId] as const,

  managerHistory: (id: number | undefined, careerId: number | undefined) =>
    [...nationalTeamKeys.detail(id), 'manager-history', careerId] as const,
};
