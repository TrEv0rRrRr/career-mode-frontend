export const countryKeys = {
  all: ['countries'] as const,

  byId: (id: number) => [...countryKeys.all, id] as const,
};
