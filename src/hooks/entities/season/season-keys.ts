export const seasonKeys = {
  all: ['seasons'] as const,

  current: (careerId: number | undefined) =>
    [...seasonKeys.all, 'current', careerId] as const,

  detail: (id: number, careerId: number | undefined) =>
    [...seasonKeys.all, id, careerId] as const,
};
