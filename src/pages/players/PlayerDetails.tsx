import BackButton from '@/shared/ui/BackButton.tsx';
import { useParams } from 'react-router';

const PlayerDetails = () => {
  const { playerId } = useParams();

  return (
    <div>
      <BackButton />
      PlayerDetails {playerId}
    </div>
  );
};

export default PlayerDetails;
