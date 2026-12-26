import useCareerContext from '@/hooks/entities/career/useCareerContext.ts';
import ErrorPage from '@/shared/components/ErrorPage.tsx';
import Loading from '@/shared/components/Loading.tsx';
import { Navigate, Outlet } from 'react-router';

export function RequireCareer() {
  const { careerId, isLoading, isCareersError } = useCareerContext();

  if (isLoading) return <Loading />;

  if (isCareersError) return <ErrorPage />;

  if (!careerId) return <Navigate to='/careers/new' replace />;

  return <Outlet />;
}
