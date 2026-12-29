
import type { NationalTeam } from '@/entities/national-team.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import ClubImage from '@/shared/ui/ClubImage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { Link } from 'react-router';

type NationalTeamElementProps = {
  nationalTeam: NationalTeam;
};

const NationalTeamElement = ({
  nationalTeam,
}: NationalTeamElementProps) => {
  const { country, countryImg } = useCountries(nationalTeam.countryId);
  const { data: nationalTeamImages } = useImages(
    ImageEntityType.NATIONAL_TEAMS,
  );
  const nationalTeamImage = getEntityImage(
    nationalTeamImages,
    nationalTeam.id,
  );

  return (
    <Link to={`/national-teams/${nationalTeam.id}`}>
      <div className='flex items-center gap-4 p-4'>
        <ClubImage
          clubName={nationalTeam.name}
          imgUrl={nationalTeamImage?.url}
          primaryColor={nationalTeam.primaryColor}
          secondaryColor={nationalTeam.secondaryColor}
        />

        <div className='min-w-0 flex-1'>
          <h3 className='truncate font-semibold'>{nationalTeam.name}</h3>
          <CountryImg
            countryImg={countryImg}
            countryName={country}
            withMarginTop
          />
        </div>

        <div className='hidden items-center gap-8 text-sm text-muted md:flex'>
          <div>
            <p className='text-xs text-muted'>Stadium</p>
            <p className='mt-0.5 font-medium text-foreground'>
              {nationalTeam.stadium.name}
            </p>
          </div>

          <div>
            <p className='text-xs text-muted'>Confederation</p>
            <p className='mt-0.5 font-medium text-foreground'>
              {nationalTeam.confederation}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NationalTeamElement;
