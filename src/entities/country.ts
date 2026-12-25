import type { Confederation } from '@/types/enums.ts';

export interface Country {
  id: number;
  name: string;
  code: string;
  confederation: Confederation;
}
