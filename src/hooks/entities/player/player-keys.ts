export const playerKeys = {
  all: ['players'] as const,

  detail: (id: number) => [...playerKeys.all, id] as const,
};
