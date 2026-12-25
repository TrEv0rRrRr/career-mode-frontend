import { CountriesService } from '@/services/entities/countries.service.ts';
import { useQuery } from '@tanstack/react-query';
import { countryKeys } from './country-keys.ts';

export const useCountries = () => {
  return useQuery({
    queryKey: countryKeys.all,
    queryFn: () => CountriesService.getCountries(),
  });
};
