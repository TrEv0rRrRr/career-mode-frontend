import type { Manager } from '@/entities/manager.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import EntityElement from '@/shared/components/EntityElement.tsx';
import CountryImg from '@/shared/ui/CountryImg';
import PersonImage from '@/shared/ui/PersonImage';
import { ImageEntityType } from '@/types/enums.ts';
import { differenceInYears } from 'date-fns';

type ManagerElementProps = {
  manager: Manager;
};

export const ManagerElement = ({ manager }: ManagerElementProps) => {
  const { data: countriesData } = useCountries();

  const countries = new Map<number, string>(
    countriesData?.map((c) => [c.id, c.name]),
  );

  const { data: managerImgs } = useImages(ImageEntityType.MANAGERS);

  const { data: countryImgs } = useImages(ImageEntityType.COUNTRIES);

  const countryImg = getEntityImage(countryImgs, manager.countryId);

  const managerImg = getEntityImage(managerImgs, manager.id);

  const managerBirthDate = new Date(manager.birthDate);

  const now = new Date();

  const managerAge = `${differenceInYears(now, managerBirthDate).toString()} years`;

  const country = countries.get(manager.countryId);

  return (
    <EntityElement entity={manager} entityName='managers'>
      {/* Manager image */}
      <PersonImage
        personImg={managerImg}
        placeholderImgName='manager'
        entityName={manager.name}
      />

      {/* Manager information */}
      <div className='min-w-0 flex-1'>
        <h3 className='truncate text-base font-semibold text-foreground'>
          {manager.name}
        </h3>

        <div className='mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted'>
          <CountryImg countryImg={countryImg} countryName={country} />

          <span className='size-1 rounded-full bg-border' />

          <span>{managerAge}</span>
        </div>
      </div>
    </EntityElement>
  );
};
