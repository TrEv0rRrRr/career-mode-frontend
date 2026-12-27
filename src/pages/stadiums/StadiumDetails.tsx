import { useParams } from 'react-router';

const StadiumDetails = () => {
  const { stadiumId } = useParams();
  return <div>StadiumDetails {stadiumId}</div>;
};

export default StadiumDetails;
