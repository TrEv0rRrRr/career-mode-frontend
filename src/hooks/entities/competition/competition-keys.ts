import type { CompetitionFormat, CompetitionType } from '@/types/enums.ts';

export const competitionKeys = {
  all: ['competitions'] as const,

  detail: (id: number | undefined) => [...competitionKeys.all, id],

  byTypeOrFormat: (format?: CompetitionFormat, type?: CompetitionType) =>
    [...competitionKeys.all, { format, type }] as const,
};
