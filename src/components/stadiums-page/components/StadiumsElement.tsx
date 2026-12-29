import type { Stadium } from '@/entities/stadium.ts';
import { formatStadiumCapacity } from '@/helpers/formatStadiumCapacity.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import stadiumPlaceholder from '@/images/placeholders/stadium.png';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { Link } from 'react-router';

type StadiumsElementProps = {
  stadium: Stadium;
};

const StadiumsElement = ({ stadium }: StadiumsElementProps) => {
  const { country, countryImg } = useCountries(stadium.countryId);
  const { data: stadiumImages } = useImages(ImageEntityType.STADIUMS);
  const stadiumImage = getEntityImage(stadiumImages, stadium.id);
  const homeTeamName =
    stadium.homeClub?.name ?? stadium.homeNationalTeam?.name ?? '—';

  return (
    <Link to={`/stadiums/${stadium.id}`}>
      <div className='flex items-center gap-4 p-4'>
        <div className='flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-background'>
          <img
            src={stadiumImage?.url ?? stadiumPlaceholder}
            alt={`${stadium.name} stadium`}
            className='size-full object-cover'
          />
        </div>

        <div className='min-w-0 flex-1'>
          <h3 className='truncate font-semibold'>{stadium.name}</h3>
          <CountryImg
            countryImg={countryImg}
            countryName={country}
            withMarginTop
          />
        </div>

        <div className='hidden items-center gap-8 text-sm text-muted md:flex'>
          <div>
            <p className='text-xs text-muted'>Capacity</p>
            <p className='mt-0.5 font-medium text-foreground'>
              {formatStadiumCapacity(stadium.capacity)}
            </p>
          </div>

          <div>
            <p className='text-xs text-muted'>Home team</p>
            <p className='mt-0.5 max-w-48 truncate font-medium text-foreground'>
              {homeTeamName}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default StadiumsElement;