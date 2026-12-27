import BackButton from '@/shared/ui/BackButton.tsx';
import { useParams } from 'react-router';

const ClubDetails = () => {
  const { clubId } = useParams();
  return (
    <div>
      <BackButton />
      Club Details {clubId}
    </div>
  );
};

export default ClubDetails;
