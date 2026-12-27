export const transfersKeys = {
  all: (careerId: number | undefined) => ['transfers', careerId] as const,
};
