import type { Player } from '@/entities/player.ts';
import { capitalizeString } from '@/helpers/capitalizeString.ts';
import { determineOverallTextColor } from '@/helpers/determineOverallTextColor.ts';
import { useCountry } from '@/hooks/entities/country/useCountry.ts';
import { useImages } from '@/hooks/entities/image/useImages.ts';
import { ImageEntityType } from '@/types/enums.ts';

type PlayerElementProps = {
  player: Player;
};

const PlayerElement = ({ player }: PlayerElementProps) => {
  const { data: country } = useCountry(player.countryId);

  const { data: imgs } = useImages(ImageEntityType.COUNTRIES);

  const countryImg = imgs?.find(
    ({ entityId }) => entityId === player.countryId,
  );

  const playerPreferredFoot = `${capitalizeString(player.preferredFoot)} foot`;
  const playerHeight = `${player.height} m`;
  const playerWeight = `${player.weight} kg`;

  const overallTextColor = determineOverallTextColor(player.overall);

  return (
    <div className='group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:bg-card-hover'>
      {/* Player image */}
      <div className='flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1'>
        {/* acá irá la img del jugador */}
      </div>

      {/* Player information */}
      <div className='min-w-0 flex-1'>
        <h3 className='truncate text-base font-semibold text-foreground'>
          {player.name}
        </h3>

        <div className='mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted'>
          <div className='flex items-center gap-2'>
            {/* acá irá la img de la bandera */}
            {countryImg && (
              <img
                src={countryImg.url}
                alt={`${country?.name ?? 'Country'} flag`}
                className='size-4 rounded-full object-cover'
              />
            )}
            <span>{country?.name}</span>
          </div>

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
