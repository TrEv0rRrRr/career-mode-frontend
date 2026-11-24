import { useClubs } from '@/hooks/entities/club/useClub.ts';
import { useCompetition } from '@/hooks/entities/competition/useCompetition.ts';
import { usePlayers } from '@/hooks/entities/player/usePlayer.ts';
import { useSeasons } from '@/hooks/entities/season/useSeason.ts';
import { Shield, Trophy, Users } from 'lucide-react';
import SeasonCountCardData from '../ui/SeasonCountCardData.tsx';

const SeasonOverview = () => {
  const { allClubs } = useClubs();
  const { allPlayers } = usePlayers();
  const { currentSeason } = useSeasons();
  const { allCompetitions } = useCompetition();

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
