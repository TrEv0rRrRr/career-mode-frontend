import type { Manager } from '@/entities/manager.ts';
import { api } from '../api.ts';

export class ManagersService {
  static async getManagers(): Promise<Manager[]> {
    const { data } = await api.get<Manager[]>('/managers');
    return data;
  }

  static async getManagerById(managerId: number): Promise<Manager> {
    const { data } = await api.get<Manager>(`/managers/${managerId}`);
    return data;
  }
}
