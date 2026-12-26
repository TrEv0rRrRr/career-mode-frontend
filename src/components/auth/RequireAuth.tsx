import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import Loading from '@/shared/components/Loading.tsx';
import { Navigate, Outlet } from 'react-router';

const RequireAuth = () => {
  const { token, isLoading } = useAuthContext();

  if (isLoading) return <Loading />;

  if (!token) return <Navigate to='/login' replace />;

  return <Outlet />;
};

export default RequireAuth;
