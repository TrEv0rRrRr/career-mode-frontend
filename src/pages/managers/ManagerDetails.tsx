import { useParams } from 'react-router';

const ManagerDetails = () => {
  const { managerId } = useParams();
  return <div>ManagerDetails {managerId}</div>;
};

export default ManagerDetails;
