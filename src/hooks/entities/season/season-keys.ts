export const seasonKeys = {
  all: ["seasons"] as const,

  current: () => [...seasonKeys.all, "current"] as const,

  detail: (id: number) => [...seasonKeys.all, id] as const,
};
