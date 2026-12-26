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
import { BrowserRouter, Route, Routes } from 'react-router';
import { MainLayout } from '../layouts/MainLayout';

function NotFoundPage() {
  return <h2 className='text-2xl font-semibold'>404 - Not Found</h2>;
}

export function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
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

        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/forgot-password' element={<ForgotPassword />} />

        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
