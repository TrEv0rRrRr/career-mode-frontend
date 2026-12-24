export interface Career {
  id: number;
  managerName: string;
  clubId: number;
  startDate: Date;
  endDate: Date | null;
  completed: boolean;
}
