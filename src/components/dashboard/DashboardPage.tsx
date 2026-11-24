import { useCareer } from '@/hooks/entities/career/useCareer.ts';
import { MatchStatus } from '@/types/enums.ts';
import ActiveCompetitions from './components/ActiveCompetitions.tsx';
import DashboardMatches from './components/DashboardMatches.tsx';
import SeasonOverview from './components/SeasonOverview.tsx';

const DashboardPage = () => {
  const { selectedClubId } = useCareer(1);
  return (
    <div className='flex flex-col gap-10'>
      <SeasonOverview />
      <div className='flex justify-between items-center'>
        <DashboardMatches
          clubId={selectedClubId}
          title='Upcoming matches'
          matchesStatus={MatchStatus.SCHEDULED}
          notFoundMessage='This team has no match scheduled yet'
        />
        <DashboardMatches
          clubId={selectedClubId}
          title='Recent results'
          matchesStatus={MatchStatus.PLAYED}
          notFoundMessage='This team has not played any match yet'
        />
      </div>
      <ActiveCompetitions />
    </div>
  );
};

export default DashboardPage;
