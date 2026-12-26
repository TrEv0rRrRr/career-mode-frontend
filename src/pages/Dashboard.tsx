import ActiveCompetitions from '@/components/dashboard/components/ActiveCompetitions.tsx';
import DashboardMatches from '@/components/dashboard/components/DashboardMatches.tsx';
import SeasonOverview from '@/components/dashboard/components/SeasonOverview.tsx';
import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { MatchStatus } from '@/types/enums.ts';
import Login from './Login.tsx';

const Dashboard = () => {
  const { career } = useCareerContext();

  const selectedClubId = career?.clubId;

  if (!selectedClubId) {
    // return (
    //   <div className='flex min-h-[60vh] items-center justify-center'>
    //     <div className='text-center'>
    //       <Shield size={32} className='mx-auto mb-3 text-muted' />
    //       <h2 className='font-semibold'>No club selected</h2>
    //       <p className='mt-1 text-sm text-muted'>
    //         Select a club to view your dashboard.
    //       </p>
    //     </div>
    //   </div>
    // );

    return <Login />;
  }

  return (
    <div className='flex flex-col gap-8'>
      <SeasonOverview />

      <div className='grid grid-cols-1 gap-6 xl:grid-cols-2'>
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

export default Dashboard;
