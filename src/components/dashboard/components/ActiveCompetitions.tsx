import { useCompetitionEditions } from '@/hooks/entities/competition-edition/useCompetitionEditions.ts';
import { useState } from 'react';

const ActiveCompetitions = () => {
  const { data: activeEditions, isLoading, isError } = useCompetitionEditions();
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const handleClick = (id: number) => {
    setSelectedId(id);
  };

  return (
    <div className='flex flex-col gap-3 border border-border rounded-lg p-3'>
      <h2 className='text-2xl'>Active competitions</h2>
      {isLoading && <p>Loading...</p>}
      {isError && (
        <p className='text-danger'>
          There was an error while trying to load the active competitions
        </p>
      )}
      {!isLoading && !isError && (
        <ul className='flex flex-col gap-2'>
          {activeEditions?.map((e) => (
            <li
              key={e.id}
              onClick={() => handleClick(e.id)}
              className='flex gap-3 items-center cursor-pointer hover:bg-elevated p-2 hover:transition-all rounded-lg'
              title={e.competition.name}
            >
              <img
                src={`${e.competition.logo}`}
                alt={e.competition.name}
                className='w-10 h-10 object-cover rounded-xl bg-white'
              />
              <p className='text-md'>{e.competition.name}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ActiveCompetitions;
