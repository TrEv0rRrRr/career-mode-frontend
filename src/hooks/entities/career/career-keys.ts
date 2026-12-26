export const careerKeys = {
  all: ['careers'] as const,

  byId: (careerId: number | undefined) =>
    [...careerKeys.all, careerId] as const,
};
