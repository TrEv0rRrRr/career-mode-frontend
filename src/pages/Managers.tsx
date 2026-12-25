import ManagersList from '@/components/managers-page/components/ManagersList.tsx';
import { useManagers } from '@/hooks/entities/manager/useManagers.ts';

const Managers = () => {
  const { data: managers, isLoading, isError } = useManagers();

  return (
    <ManagersList managers={managers} isLoading={isLoading} isError={isError} />
  );
};

export default Managers;
