export const nationalTeamKeys = {
  detail: (id: number | undefined) => ['national-teams', id] as const,

  squad: (id: number | undefined, careerId: number | undefined) =>
    [...nationalTeamKeys.detail(id), 'squad', careerId] as const,

  matches: (id: number | undefined, careerId: number | undefined) =>
    [...nationalTeamKeys.detail(id), 'matches', careerId] as const,

  managerHistory: (id: number | undefined, careerId: number | undefined) =>
    [...nationalTeamKeys.detail(id), 'manager-history', careerId] as const,
};
