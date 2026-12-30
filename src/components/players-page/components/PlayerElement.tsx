import type { Player } from '@/entities/player.ts';
import { capitalizeString } from '@/helpers/capitalizeString.ts';
import { determineOverallTextColor } from '@/helpers/determineOverallTextColor.ts';
import { formatDate } from '@/helpers/formatDate.ts';
import { getEntityImage } from '@/helpers/getEntityImage.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import EntityElement from '@/shared/components/EntityElement.tsx';
import CountryImg from '@/shared/ui/CountryImg';
import PersonImage from '@/shared/ui/PersonImage';
import PlayerPrimaryPosition from '@/shared/ui/PlayerPrimaryPosition.tsx';
import { ImageEntityType } from '@/types/enums.ts';

type PlayerElementProps = {
  player: Player;
  jerseyNumber?: number;
  startDate?: string;
};

const PlayerElement = ({
  player,
  jerseyNumber,
  startDate,
}: PlayerElementProps) => {
  const { country, countryImg } = useCountries(player.countryId);

  const { data: playerImgs } = useImages(ImageEntityType.PLAYERS);

  const playerImg = getEntityImage(playerImgs, player.id);

  const playerPreferredFoot = `${capitalizeString(player.preferredFoot)} foot`;
  const playerHeight = `${player.height} m`;
  const playerWeight = `${player.weight} kg`;

  const overallTextColor = determineOverallTextColor(player.overall);

  return (
    <EntityElement entity={player} entityName='players'>
      {/* Player image */}
      <PersonImage
        personImg={playerImg}
        placeholderImgName='player'
        entityName={player.name}
      />

      {/* Player information */}
      <div className='min-w-0 flex-1'>
        <h3 className='truncate text-base font-semibold text-foreground'>
          {jerseyNumber !== undefined && (
            <span className='mr-2 text-sm font-medium text-muted'>
              #{jerseyNumber}
            </span>
          )}
          {player.name}
        </h3>

        <div className='mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted'>
          <CountryImg countryImg={countryImg} countryName={country} />

          <span className='size-1 rounded-full bg-border' />

          <PlayerPrimaryPosition
            playerId={player.id}
            className='text-sm text-muted'
          />
        </div>

        <ul className='mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-muted'>
          <li>{playerPreferredFoot}</li>
          <li className='size-1 rounded-full bg-border' />
          <li>{playerHeight}</li>
          <li className='size-1 rounded-full bg-border' />
          <li>{playerWeight}</li>
          {startDate && (
            <>
              <li className='size-1 rounded-full bg-border' />
              <li>Since {formatDate(startDate)}</li>
            </>
          )}
        </ul>
      </div>

      {/* Player ratings */}
      <div className='flex shrink-0 items-center gap-3'>
        <div className='flex flex-col items-center justify-center gap-0.5'>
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
        <div aria-hidden='true' className='h-8 w-px bg-border' />
        <div className='flex flex-col items-center justify-center gap-0.5'>
          <span
            style={{ color: determineOverallTextColor(player.potential) }}
            className='text-3xl font-bold leading-none tabular-nums'
          >
            {player.potential}
          </span>
          <span className='text-[10px] font-bold tracking-widest text-muted'>
            POT
          </span>
        </div>
      </div>
    </EntityElement>
  );
};

export default PlayerElement;
