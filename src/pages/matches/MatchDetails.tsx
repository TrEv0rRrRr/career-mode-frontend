import { useParams } from 'react-router';

const MatchDetails = () => {
  const { matchId } = useParams();
  return <div>MatchDetails {matchId}</div>;
};

export default MatchDetails;
