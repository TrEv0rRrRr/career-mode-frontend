import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { useCompetitions } from '@/hooks/entities/competition/useCompetitions.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import { useCurrentSeason } from '@/hooks/entities/season/useCurrentSeason.ts';
import { Shield, Trophy, Users } from 'lucide-react';
import SeasonCountCardData from '../shared/ui/SeasonCountCardData.tsx';

const SeasonOverview = () => {
  const { careerId } = useCareerContext();
  const { data: allClubs } = useClubs();
  const { data: allPlayers } = usePlayers();
  const { data: currentSeason } = useCurrentSeason(careerId);
  const { data: allCompetitions } = useCompetitions();

  return (
    <section className='flex flex-col gap-4'>
      <div>
        <p className='text-sm font-medium text-primary'>Career overview</p>
        <h1 className='text-2xl font-semibold tracking-tight'>
          Season {currentSeason?.code ?? '--'}
        </h1>
      </div>

      <div className='grid grid-cols-3 overflow-hidden rounded-xl border border-border bg-surface'>
        <div className='border-r border-border p-5'>
          <SeasonCountCardData
            icon={Trophy}
            data={allCompetitions}
            text='Competitions'
          />
        </div>

        <div className='border-r border-border p-5'>
          <SeasonCountCardData icon={Shield} data={allClubs} text='Clubs' />
        </div>

        <div className='p-5'>
          <SeasonCountCardData icon={Users} data={allPlayers} text='Players' />
        </div>
      </div>
    </section>
  );
};

export default SeasonOverview;
