export const matchKeys = {
  all: ['matches'] as const,

  detail: (id: number | undefined, careerId: number | undefined) =>
    [...matchKeys.all, id, careerId] as const,
};
