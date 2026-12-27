import BackButton from '@/shared/ui/BackButton.tsx';
import { useParams } from 'react-router';

const ManagerDetails = () => {
  const { managerId } = useParams();
  return (
    <div>
      <BackButton />
      ManagerDetails {managerId}
    </div>
  );
};

export default ManagerDetails;
