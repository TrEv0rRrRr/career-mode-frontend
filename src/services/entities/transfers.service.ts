import type { Transfer } from '@/entities/transfer.ts';
import { api } from '../api.ts';

export class TransfersService {
  static async getTransfers(careerId: number) {
    const { data } = await api.get<Transfer[]>(`/transfers/${careerId}`);
    return data;
  }
}
