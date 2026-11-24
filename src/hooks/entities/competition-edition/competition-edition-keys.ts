export const competitionEditionKeys = {
  all: ["competition-editions"] as const,

  current: () => [...competitionEditionKeys.all, "current"] as const,

  detail: (id: number) => [...competitionEditionKeys.all, id] as const,

  matches: (id: number) =>
    [...competitionEditionKeys.detail(id), "matches"] as const,
};
