import { useClubMatches } from '@/hooks/entities/club/useClubMatches.ts';
import { MatchStatus } from '@/types/enums.ts';
import { useState } from 'react';
import MatchCard from '../ui/MatchCard.tsx';

interface DashboardMatchesProps {
  clubId: number | undefined;
  matchesStatus: MatchStatus;
  title: string;
  notFoundMessage: string;
}

const DashboardMatches = ({
  title,
  clubId,
  matchesStatus,
  notFoundMessage,
}: DashboardMatchesProps) => {
  const { data, isLoading, isError } = useClubMatches(clubId);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleClick = (id: number) => {
    setSelectedId(id);
  };

  const matches = data?.filter((d) => d.status === matchesStatus);

  return (
    <div className='flex flex-col gap-3 border border-border rounded-lg p-3'>
      <h2 className='text-2xl'>{title}</h2>
      {matches?.length === 0 && <p>{notFoundMessage}</p>}
      {isLoading && <p>Loading...</p>}
      {isError && (
        <p className='text-danger'>
          There was an error while loading the matches
        </p>
      )}
      {!isLoading && !isError && (
        <ul className='flex flex-col gap-2'>
          {matches?.map((m) => (
            <li
              key={m.id}
              onClick={() => handleClick(m.id)}
              className='flex gap-3 items-center cursor-pointer hover:bg-elevated p-2 hover:transition-all rounded-lg'
            >
              <MatchCard match={m} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DashboardMatches;
