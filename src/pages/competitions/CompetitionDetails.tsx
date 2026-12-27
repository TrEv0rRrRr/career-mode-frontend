import BackButton from '@/shared/ui/BackButton.tsx';
import { useParams } from 'react-router';

const CompetitionDetails = () => {
  const { competitionId } = useParams();

  return (
    <div>
      <BackButton />
      CompetitionDetails {competitionId}
    </div>
  );
};

export default CompetitionDetails;
