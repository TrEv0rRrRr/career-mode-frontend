import type { Country } from '@/entities/country.ts';
import { api } from '../api.ts';

export class CountriesService {
  static async getById(id: number) {
    const { data } = await api.get<Country>(`/countries/${id}`);
    return data;
  }
}
