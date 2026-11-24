import { useClubs } from '@/hooks/entities/club/useClubs.ts';
import { useCompetitions } from '@/hooks/entities/competition/useCompetitions.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayers.ts';
import { useSeasons } from '@/hooks/entities/season/useSeasons.ts';
import { Shield, Trophy, Users } from 'lucide-react';
import SeasonCountCardData from '../ui/SeasonCountCardData.tsx';

const SeasonOverview = () => {
  const { data: allClubs } = useClubs();
  const { data: allPlayers } = usePlayers();
  const { data: currentSeason } = useSeasons();
  const { data: allCompetitions } = useCompetitions();

  return (
    <div className='flex flex-col gap-3 w-full'>
      <h1>Season {currentSeason?.code} - Overview</h1>
      <div className='flex gap-20'>
        <SeasonCountCardData
          key={`C-${allCompetitions?.length}`}
          icon={Trophy}
          data={allCompetitions}
          text='Competitions'
        />
        <SeasonCountCardData
          key={`T-${allClubs?.length}`}
          icon={Shield}
          data={allClubs}
          text='Teams'
        />
        <SeasonCountCardData
          key={`P-${allPlayers?.length}`}
          icon={Users}
          data={allPlayers}
          text='Players'
        />
      </div>
    </div>
  );
};

export default SeasonOverview;
