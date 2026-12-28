import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useClub } from '@/hooks/entities/club/useClub.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import BackButton from '@/shared/ui/BackButton.tsx';
import ClubImage from '@/shared/ui/ClubImage.tsx';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { useParams } from 'react-router';

const ClubDetails = () => {
  const { clubId } = useParams();

  const id = Number(clubId);

  const { data: club } = useClub(id);

  const { data: countriesDatas } = useCountries();

  const countries = new Map<number, string>(
    countriesDatas?.map((c) => [c.id, c.name]),
  );

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: countryImages } = useImages(ImageEntityType.COUNTRIES);

  const clubImg = getEntityImage(clubImages, id);

  const countryImg = getEntityImage(countryImages, id);

  const country = countries.get(id);

  return (
    <div className='flex flex-col gap-5' key={clubId}>
      <BackButton />
      <div className='flex gap-5'>
        <ClubImage
          clubName={club?.name}
          imgUrl={clubImg?.url}
          primaryColor={club?.primaryColor}
          secondaryColor={club?.secondaryColor}
          size='size-50'
        />
        <div>
          <ul>
            <li>{club?.name}</li>
            <li>
              <CountryImg countryImg={countryImg} countryName={country} />
            </li>
            <li>{formatDate(club?.foundationDate)}</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ClubDetails;
