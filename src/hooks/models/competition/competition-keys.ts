export const competitionKeys = {
  all: ["competitions"] as const,

  current: () => [...competitionKeys.all, "current"] as const,

  detail: (id: number) => [...competitionKeys.all, id] as const,

  matches: (id: number) => [...competitionKeys.detail(id), "matches"] as const,
};
