import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { usePlayer } from '@/hooks/entities/player/usePlayer.ts';
import BackButton from '@/shared/ui/BackButton.tsx';
import { ImageEntityType } from '@/types/enums.ts';
import { useParams } from 'react-router';

const PlayerDetails = () => {
  const { playerId } = useParams();

  const id = Number(playerId);

  const { data: player } = usePlayer(id);

  const countries = useCountries();

  const country = countries.get(Number(player?.countryId));

  const { data: playerImages } = useImages(ImageEntityType.PLAYERS);

  const { data: countryImages } = useImages(ImageEntityType.COUNTRIES);

  const playerImg = getEntityImage(playerImages, id);

  const countryImg = getEntityImage(countryImages, Number(player?.countryId));

  return (
    <div>
      <BackButton />
      PlayerDetails {playerId}
    </div>
  );
};

export default PlayerDetails;
