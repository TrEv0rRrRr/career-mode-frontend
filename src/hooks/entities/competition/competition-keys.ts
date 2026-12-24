import type { CompetitionFormat, CompetitionType } from '@/types/enums.ts';

export const competitionKeys = {
  all: ['competitions'] as const,

  detail: (id: number) => [...competitionKeys.all, id] as const,

  matches: (id: number) => [...competitionKeys.detail(id), 'matches'] as const,

  byTypeOrFormat: (format?: CompetitionFormat, type?: CompetitionType) =>
    [...competitionKeys.all, { format, type }] as const,
};
