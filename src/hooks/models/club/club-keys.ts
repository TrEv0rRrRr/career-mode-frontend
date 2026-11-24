export const clubKeys = {
  all: ["clubs"] as const,

  current: () => [...clubKeys.all, "current"] as const,

  detail: (id: number) => [...clubKeys.all, id] as const,

  matches: (id: number) => [...clubKeys.detail(id), "matches"] as const,
};
