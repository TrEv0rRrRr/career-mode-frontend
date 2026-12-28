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

  const { data: countriesData } = useCountries();

  const countries = new Map<number, string>(
    countriesData?.map((c) => [c.id, c.name]),
  );

  const { data: clubImages } = useImages(ImageEntityType.CLUBS);

  const { data: countryImages } = useImages(ImageEntityType.COUNTRIES);

  const clubImg = getEntityImage(clubImages, id);

  const countryImg = getEntityImage(countryImages, Number(club?.countryId));

  const country = countries.get(Number(club?.countryId));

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
        <ul className='flex flex-col gap-3'>
          <li>Name: {club?.name}</li>
          <li className='flex gap-3'>
            Country:
            <CountryImg countryImg={countryImg} countryName={country} />
          </li>
          <li>
            Foundation date:{' '}
            {club?.foundationDate && formatDate(club.foundationDate)}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default ClubDetails;
