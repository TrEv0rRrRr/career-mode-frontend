export const seasonKeys = {
  all: (careerId: number | undefined) => ['seasons', careerId] as const,

  current: (careerId: number | undefined) =>
    [...seasonKeys.all(careerId), 'current'] as const,

  detail: (id: number | undefined, careerId: number | undefined) =>
    [...seasonKeys.all(careerId), id] as const,
};
