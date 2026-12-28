export const managerKeys = {
  all: ['managers'] as const,

  detail: (id: number | undefined) => [...managerKeys.all, id] as const,
};
