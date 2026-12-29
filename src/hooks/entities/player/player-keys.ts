export const playerKeys = {
  all: ['players'] as const,

  detail: (id: number | undefined) => [...playerKeys.all, id] as const,

  position: (id: number | undefined) =>
    [...playerKeys.detail(id), 'positions'] as const,
};
