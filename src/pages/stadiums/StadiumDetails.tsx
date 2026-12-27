import BackButton from '@/shared/ui/BackButton.tsx';
import { useParams } from 'react-router';

const StadiumDetails = () => {
  const { stadiumId } = useParams();
  return (
    <div>
      <BackButton />
      StadiumDetails {stadiumId}
    </div>
  );
};

export default StadiumDetails;
