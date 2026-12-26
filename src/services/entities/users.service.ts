import type { User } from '@/entities/user.ts';
import { api } from '../api.ts';

export class UsersService {
  static async getByEmail(email: string | undefined): Promise<User> {
    const { data } = await api.get<User>(`/users/${email}`);

    return data;
  }
}
