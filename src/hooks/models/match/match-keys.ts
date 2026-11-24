export const matchKeys = {
  all: ["matches"] as const,

  detail: (id: number) => [...matchKeys.all, id] as const,
};
