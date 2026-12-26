export interface Career {
  id: number;
  managerName: string;
  clubId: number;
  startDate: string;
  endDate: string | null;
  completed: boolean;
}
