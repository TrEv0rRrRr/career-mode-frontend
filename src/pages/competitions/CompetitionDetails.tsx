import { useParams } from 'react-router';

const CompetitionDetails = () => {
  const { competitionId } = useParams();

  return <div>CompetitionDetails {competitionId}</div>;
};

export default CompetitionDetails;
