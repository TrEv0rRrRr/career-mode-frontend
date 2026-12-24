import type { Club } from '@/entities/club.ts';

type ClubElementProps = {
  club: Club;
};

const ClubElement = ({ club }: ClubElementProps) => {
  return (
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
        {/* <img
          src={club.logo}
          alt={club.name}
          className='size-full object-contain'
        /> */}
      </div>

      <div className='min-w-0 flex-1'>
        <h3 className='truncate font-semibold'>{club.name}</h3>

        <div className='mt-1 flex items-center gap-2 text-sm text-muted'>
          {/* <img
            src={`src/images/flags/${club.countryId.toLowerCase()}.png`}
            alt={`${club.country}'s flag`}
            className='size-5 rounded-full object-cover'
          /> */}

          {/* <span>{club.country}</span> */}
        </div>
      </div>

      <div className='hidden items-center gap-8 text-sm text-muted md:flex'>
        <div>
          <p className='text-xs text-muted'>Manager</p>
          {/* <p className='mt-0.5 font-medium text-foreground'>{club.manager}</p> */}
        </div>

        <div>
          <p className='text-xs text-muted'>Stadium</p>
          <p className='mt-0.5 font-medium text-foreground'>{club.stadium}</p>
        </div>

        <div>
          <p className='text-xs text-muted'>League</p>
          <p className='mt-0.5 font-medium text-foreground'>{club.initialLeagueId}</p>
        </div>
      </div>
    </div>
  );
};

export default ClubElement;
