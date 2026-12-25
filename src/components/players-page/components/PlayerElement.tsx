import type { Player } from '@/entities/player.ts';
import { capitalizeString } from '@/helpers/capitalizeString.ts';
import { determineOverallTextColor } from '@/helpers/determineOverallTextColor.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountry } from '@/hooks/entities/country/useCountry.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import CountryImg from '@/shared-ui/CountryImg.tsx';
import { ImageEntityType } from '@/types/enums.ts';

type PlayerElementProps = {
  player: Player;
};

const PlayerElement = ({ player }: PlayerElementProps) => {
  const { data: country } = useCountry(player.countryId);

  const { data: playerImgs } = useImages(ImageEntityType.PLAYERS);

  const { data: countryImgs } = useImages(ImageEntityType.COUNTRIES);

  const countryImg = getEntityImage(countryImgs, player.countryId);

  const playerImg = getEntityImage(playerImgs, player.id);

  const playerPreferredFoot = `${capitalizeString(player.preferredFoot)} foot`;
  const playerHeight = `${player.height} m`;
  const playerWeight = `${player.weight} kg`;

  const overallTextColor = determineOverallTextColor(player.overall);

  return (
    <div className='group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-card-hover'>
      {/* Player image */}
      <div className='flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1'>
        {playerImg ? (
          <img
            src={playerImg?.url}
            alt={`${player.name} photo`}
            className='size-full object-contain'
          />
        ) : (
          <img
            src='/src/images/placeholders/person.png'
            alt={`${player.name} photo`}
            className='size-full object-contain'
          />
        )}
      </div>

      {/* Player information */}
      <div className='min-w-0 flex-1'>
        <h3 className='truncate text-base font-semibold text-foreground'>
          {player.name}
        </h3>

        <div className='mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted'>
          <CountryImg countryImg={countryImg} countryName={country?.name} />

          <span className='text-border'>·</span>

          <span>
            {/* posteriormente mostrará la posición correcta de cada jugador */}
            Goalkeeper
          </span>
        </div>

        <ul className='mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted'>
          <li>{playerPreferredFoot}</li>
          <li className='size-1 rounded-full bg-border' />
          <li>{playerHeight}</li>
          <li className='size-1 rounded-full bg-border' />
          <li>{playerWeight}</li>
        </ul>
      </div>

      {/* Overall */}
      <div className='flex shrink-0 flex-col items-center justify-center gap-0.5'>
        <span
          style={{ color: overallTextColor }}
          className='text-3xl font-bold leading-none tabular-nums'
        >
          {player.overall}
        </span>
        <span className='text-[10px] font-bold tracking-widest text-muted'>
          GLB
        </span>
      </div>
    </div>
  );
};

export default PlayerElement;
