import { formatDate } from '@/helpers/formatDate.ts';
import { useCountries } from '@/hooks/entities/country/useCountries.ts';
import CountryImg from '@/shared/ui/CountryImg.tsx';
import { Link } from 'react-router';

type HistoryTeamEntryProps = {
  teamName: string;
  countryId: number;
  startDate: string;
  endDate: string | null;
  href?: string;
  detail?: string;
};

const HistoryTeamEntry = ({
  teamName,
  countryId,
  startDate,
  endDate,
  href,
  detail,
}: HistoryTeamEntryProps) => {
  const { country, countryImg } = useCountries(countryId);

  const content = (
    <div className='flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
      <div className='min-w-0'>
        <h3 className='truncate text-base font-semibold text-foreground'>
          {teamName}
        </h3>
        <div className='mt-2 flex flex-wrap items-center gap-x-3 gap-y-1'>
          <CountryImg countryImg={countryImg} countryName={country} />
          {detail && <span className='text-sm text-muted'>{detail}</span>}
        </div>
      </div>
      <p className='shrink-0 text-sm text-muted'>
        {formatDate(startDate)} – {endDate ? formatDate(endDate) : 'Present'}
      </p>
    </div>
  );

  return (
    <li className='border-b border-border p-4 last:border-b-0'>
      {href ? (
        <Link to={href} className='block rounded-lg hover:text-primary'>
          {content}
        </Link>
      ) : (
        content
      )}
    </li>
  );
};

export default HistoryTeamEntry;
