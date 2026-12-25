import type { CompetitionFormat } from '@/types/enums.ts';

/**
 * Returns a human-readable label for a competition format.
 *
 * @param format Competition format to convert into a label.
 * @returns The display label for the specified format.
 */
export const getCompetitionFormatLabel = (
  format: CompetitionFormat,
): string => {
  const labels: Record<CompetitionFormat, string> = {
    SUPER_CUP: 'Super Cup',
    LEAGUE: 'League',
    GROUPS_AND_KNOCKOUT: 'Groups + Knockout',
    KNOCKOUT: 'Knockout',
  };

  return labels[format];
};
