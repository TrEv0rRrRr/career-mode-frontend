import RequireAuth from '@/components/auth/RequireAuth.tsx';
import { RequireCareer } from '@/components/auth/RequireCareer.tsx';
import CreateCareer from '@/components/careers/components/CreateCareer.tsx';
import Calendar from '@/pages/Calendar.tsx';
import Clubs from '@/pages/Clubs.tsx';
import Competitions from '@/pages/Competitions.tsx';
import Dashboard from '@/pages/Dashboard.tsx';
import ForgotPassword from '@/pages/ForgotPassword.tsx';
import Login from '@/pages/Login.tsx';
import Managers from '@/pages/Managers.tsx';
import Players from '@/pages/Players.tsx';
import Register from '@/pages/Register.tsx';
import Settings from '@/pages/Settings.tsx';
import Transfers from '@/pages/Transfers.tsx';
import ErrorPage from '@/shared/components/ErrorPage.tsx';
import { Route, Routes } from 'react-router';
import { MainLayout } from '../layouts/MainLayout';

function NotFoundPage() {
  return (
    <ErrorPage
      statusCode={404}
      title='Page not found'
      description='The page you are looking for does not exist or was moved.'
    />
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path='/login' element={<Login />} />
      <Route path='/register' element={<Register />} />
      <Route path='/forgot-password' element={<ForgotPassword />} />

      {/* Rutas privadas */}
      <Route element={<RequireAuth />}>
        <Route path='/careers/new' element={<CreateCareer />} />

        <Route element={<RequireCareer />}>
          <Route element={<MainLayout />}>
            <Route path='/' element={<Dashboard />} />
            <Route path='/clubs' element={<Clubs />} />
            <Route path='/players' element={<Players />} />
            <Route path='/managers' element={<Managers />} />
            <Route path='/competitions' element={<Competitions />} />
            <Route path='/calendar' element={<Calendar />} />
            <Route path='/transfers' element={<Transfers />} />
            <Route path='/settings' element={<Settings />} />
          </Route>
        </Route>
      </Route>

      <Route path='*' element={<NotFoundPage />} />
    </Routes>
  );
}
