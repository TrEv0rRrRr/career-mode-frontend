import type { Country } from '@/entities/country.ts';
import { api } from '../api.ts';

export class CountriesService {
  static async getCountries(): Promise<Country[]> {
    const { data } = await api.get<Country[]>('/countries');
    return data;
  }

  static async getById(id: number) {
    const { data } = await api.get<Country>(`/countries/${id}`);
    return data;
  }
}
