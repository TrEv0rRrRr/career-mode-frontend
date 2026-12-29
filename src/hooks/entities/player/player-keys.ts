export const playerKeys = {
  all: ['players'] as const,

  detail: (id: number | undefined) => [...playerKeys.all, id] as const,

  position: (id: number | undefined) =>
    [...playerKeys.detail(id), 'positions'] as const,

  clubHistory: (id: number | undefined, careerId: number | undefined) =>
    [...playerKeys.detail(id), 'club-history', careerId] as const,

  callUpHistory: (id: number | undefined, careerId: number | undefined) =>
    [...playerKeys.detail(id), 'call-up-history', careerId] as const,
};
