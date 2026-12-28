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
  hasThirdPlaceMatch: boolean;
  maxTeamsNumber: number;
  hasTwoLeggedKnockout: boolean;
  groups: number | null;
  teamsPerGroup: number | null;
}

export type CompetitionSummary = Pick<
  Competition,
  'id' | 'name' | 'type' | 'format' | 'countryId' | 'confederation'
>;
