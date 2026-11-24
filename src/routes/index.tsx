import { BrowserRouter, Route, Routes } from 'react-router';
import { MainLayout } from '../layouts/MainLayout';

function DashboardPage() {
  return <h2 className='text-2xl font-semibold'>Dashboard</h2>;
}

function TeamsPage() {
  return <h2 className='text-2xl font-semibold'>Teams</h2>;
}

function NotFoundPage() {
  return <h2 className='text-2xl font-semibold'>404 - Not Found</h2>;
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path='/' element={<DashboardPage />} />
          <Route path='/teams' element={<TeamsPage />} />
        </Route>

        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
