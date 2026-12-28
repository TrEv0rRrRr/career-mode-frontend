import { ValueIsRequiredException } from '@/exceptions/value-is-required.exception.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { CountriesService } from '@/services/entities/countries.service.ts';
import { ImageEntityType } from '@/types/enums.ts';
import { useQuery } from '@tanstack/react-query';
import { useImages } from '../image/useImages.ts';
import { countryKeys } from './country-keys.ts';

export const useCountries = (countryId?: number | null) => {
  const countriesQuery = useQuery({
    queryKey: countryKeys.all,
    queryFn: () => CountriesService.getCountries(),
  });

  const { data: countryImgs } = useImages(ImageEntityType.COUNTRIES);

  const countries = new Map<number, string>(
    countriesQuery.data?.map((c) => [c.id, c.name]),
  );

  if (!countryId) throw new ValueIsRequiredException('Country ID');

  const country = countries.get(countryId);

  const countryImg = getEntityImage(countryImgs, countryId);

  return { countriesQuery, countries, country, countryImg };
};
