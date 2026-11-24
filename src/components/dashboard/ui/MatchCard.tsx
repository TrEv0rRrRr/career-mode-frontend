import type { Match } from '@/entities/match.ts';
import { formatDate } from '@/helpers/formatDate.ts';
import { useCompetitionEditionDetail } from '@/hooks/entities/competition-edition/useCompetitionEditionDetail.ts';

interface MatchCardProps {
  match: Match;
}

const MatchCard = ({ match }: MatchCardProps) => {
  const { editionDetail: e } = useCompetitionEditionDetail(
    match.competitionEditionId,
  );

  return (
    <div className='flex gap-4 flex-col items-center'>
      <div className='flex gap-2 items-center'>
        <img
          src={`${e?.competition.logo}`}
          alt={e?.competition.name}
          className='w-10 h-10 object-cover rounded-xl bg-white'
        />
        <p>{e?.competition.name}</p>
      </div>
      <div className='flex gap-4 items-center'>
        <img
          src={match.homeClub?.logo}
          alt={match.homeClub?.name}
          title={match.homeClub?.name}
          className='h-10 object-cover'
        />
        <div className='flex flex-col gap-1 items-center'>
          <p>
            {match.matchday && 'Matchday'}
            {match.matchday || match.type}
          </p>
          <p>{formatDate(match.date)}</p>
        </div>
        <img
          src={match.awayClub?.logo}
          alt={match.awayClub?.name}
          title={match.awayClub?.name}
          className='h-10 object-cover'
        />
      </div>
    </div>
  );
};

export default MatchCard;
