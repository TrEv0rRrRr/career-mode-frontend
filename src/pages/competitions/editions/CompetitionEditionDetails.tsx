import BackButton from '@/shared/ui/BackButton.tsx';
import { useParams } from 'react-router';

const CompetitionEditionDetails = () => {
  const { editionId } = useParams();

  return (
    <div>
      <BackButton />
      CompetitionEditionDetails {editionId}
    </div>
  );
};

export default CompetitionEditionDetails;
