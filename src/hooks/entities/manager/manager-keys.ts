export const managerKeys = {
  all: ['managers'] as const,

  detail: (id: number) => [...managerKeys.all, id] as const,
};
