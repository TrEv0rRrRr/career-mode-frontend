import type { Club } from '@/entities/club.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCompetition } from '@/hooks/entities/competition/useCompetition.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import CountryImg from '@/shared/ui/CountryImg';
import { ImageEntityType } from '@/types/enums.ts';
import { Link } from 'react-router';

type ClubElementProps = {
  club: Club;
};

const ClubElement = ({ club }: ClubElementProps) => {
  const { data: countriesData } = useCountries();

  const countries = new Map<number, string>(
    countriesData?.map((c) => [c.id, c.name]),
  );

  const { data: countryImgs } = useImages(ImageEntityType.COUNTRIES);

  const { data: clubImgs } = useImages(ImageEntityType.CLUBS);

  const countryImg = getEntityImage(countryImgs, club.countryId);

  const clubImg = getEntityImage(clubImgs, club.id);

  const { data: league } = useCompetition(club.initialLeagueId);

  const country = countries.get(club.countryId);

  const placeholderImg = '/src/images/placeholders/club.png';

  return (
    <Link to={`/clubs/${club.id}`}>
      <div className='flex items-center gap-4 p-4'>
        <div
          style={
            {
              '--fromColor': club.primaryColor,
              '--toColor': club.secondaryColor,
            } as React.CSSProperties
          }
          className='flex size-16 shrink-0 items-center justify-center rounded-lg bg-linear-to-b from-(--fromColor) to-(--toColor) p-2'
        >
          <img
            src={clubImg?.url ?? placeholderImg}
            alt={`${club.name} logo`}
            className='size-full object-contain'
          />
        </div>

        <div className='min-w-0 flex-1'>
          <h3 className='truncate font-semibold'>{club.name}</h3>

          <CountryImg
            countryImg={countryImg}
            countryName={country}
            withMarginTop
          />
        </div>

        <div className='hidden items-center gap-8 text-sm text-muted md:flex'>
          <div>
            <p className='text-xs text-muted'>Stadium</p>
            <p className='mt-0.5 font-medium text-foreground'>{club.stadium}</p>
          </div>

          <div>
            <p className='text-xs text-muted'>League</p>
            <p className='mt-0.5 font-medium text-foreground'>{league?.name}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ClubElement;
