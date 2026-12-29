export const clubKeys = {
  all: ['clubs'] as const,

  detail: (id: number | undefined) => [...clubKeys.all, id] as const,

  matches: (id: number | undefined, careerId: number | undefined) =>
    [...clubKeys.detail(id), 'matches', careerId] as const,

  squad: (id: number | undefined, careerId: number | undefined) =>
    [...clubKeys.detail(id), 'squad', careerId] as const,

  managerHistory: (id: number | undefined, careerId: number | undefined) =>
    [...clubKeys.detail(id), 'manager-history', careerId] as const,
};
