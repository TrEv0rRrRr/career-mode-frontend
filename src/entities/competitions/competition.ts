import {
  CompetitionFormat,
  CompetitionType,
  Confederation,
} from '../../types/enums.ts';

export interface Competition {
  id: number;
  name: string;
  type: CompetitionType;
  format: CompetitionFormat;
  countryId: number | null;
  confederation: Confederation | null;
}

export type CompetitionSummary = Omit<Competition, 'type' | 'format'>;
