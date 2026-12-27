import BackButton from '@/shared/ui/BackButton.tsx';
import { useParams } from 'react-router';

const MatchDetails = () => {
  const { matchId } = useParams();
  return (
    <div>
      <BackButton />
      MatchDetails {matchId}
    </div>
  );
};

export default MatchDetails;
