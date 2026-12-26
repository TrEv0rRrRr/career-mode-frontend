import type { User } from '@/entities/user.ts';
import { api } from '../api.ts';
import type { ChangePasswordDto } from '../dto/user/change-password.dto.ts';

export class UsersService {
  static async getByEmail(email: string | undefined): Promise<User> {
    const { data } = await api.get<User>(`/users/${email}`);

    return data;
  }

  static async changePassword(body: ChangePasswordDto) {
    const { data } = await api.patch<User>('/users/me/change', body);

    return data;
  }
}
