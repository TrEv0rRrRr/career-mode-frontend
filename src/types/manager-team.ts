import type { Manager } from '@/entities/manager.ts';

export interface ManagerTeam {
  id: number;
  startDate: string;
  endDate: string | null;
  manager: Manager;
}
