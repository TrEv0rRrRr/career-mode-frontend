import { useParams } from 'react-router';

const PlayerDetails = () => {
  const { playerId } = useParams();

  return <div>PlayerDetails {playerId}</div>;
};

export default PlayerDetails;
