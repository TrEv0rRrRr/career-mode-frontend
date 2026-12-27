import { useClub } from '@/hooks/entities/club/useClub.ts';
import { useParams } from 'react-router';

const ClubDetails = () => {
  const { clubId } = useParams();

  const { data: club, isLoading } = useClub(Number(clubId));

  return <div>Club Details</div>;
};

export default ClubDetails;
