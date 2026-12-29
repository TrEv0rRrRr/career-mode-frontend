import type {
  Manager,
  ManagerClubHistory,
  ManagerNationalTeamHistory,
} from '@/entities/manager.ts';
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

  static async getClubHistory(
    managerId: number,
    careerId: number,
  ): Promise<ManagerClubHistory[]> {
    const { data } = await api.get<ManagerClubHistory[]>(
      `/managers/${careerId}/${managerId}/clubs/history`,
    );

    return data;
  }

  static async getNationalTeamHistory(
    managerId: number,
    careerId: number,
  ): Promise<ManagerNationalTeamHistory[]> {
    const { data } = await api.get<ManagerNationalTeamHistory[]>(
      `/managers/${careerId}/${managerId}/national-teams/history`,
    );

    return data;
  }
}
