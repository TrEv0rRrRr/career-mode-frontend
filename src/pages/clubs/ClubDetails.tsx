import { useParams } from 'react-router';

const ClubDetails = () => {
  const { clubId } = useParams();
  return <div>Club Details {clubId}</div>;
};

export default ClubDetails;
