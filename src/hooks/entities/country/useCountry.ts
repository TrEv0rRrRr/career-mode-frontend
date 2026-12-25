import { CountriesService } from '@/services/entities/countries.service.ts';
import { useQuery } from '@tanstack/react-query';
import { countryKeys } from './country-keys.ts';

export const useCountry = (id: number) => {
  return useQuery({
    queryKey: countryKeys.byId(id),
    queryFn: () => CountriesService.getById(id),
  });
};
