export const stadiumKeys = {
  all: ['stadiums'] as const,

  detail: (stadiumId: number | undefined) => [...stadiumKeys.all, stadiumId],
};
