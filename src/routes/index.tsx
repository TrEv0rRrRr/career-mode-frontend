import RequireAuth from '@/components/auth/RequireAuth.tsx';
import { RequireCareer } from '@/components/auth/RequireCareer.tsx';
import CreateCareer from '@/components/careers/components/CreateCareer.tsx';
import ForgotPassword from '@/pages/auth/ForgotPassword';
import Login from '@/pages/auth/Login';
import Register from '@/pages/auth/Register';
import Calendar from '@/pages/Calendar.tsx';
import ClubDetails from '@/pages/clubs/ClubDetails.tsx';
import Clubs from '@/pages/clubs/Clubs';
import CompetitionDetails from '@/pages/competitions/CompetitionDetails.tsx';
import Competitions from '@/pages/competitions/Competitions';
import CompetitionEditionDetails from '@/pages/competitions/editions/CompetitionEditionDetails.tsx';
import Dashboard from '@/pages/Dashboard.tsx';
import ManagerDetails from '@/pages/managers/ManagerDetails.tsx';
import Managers from '@/pages/managers/Managers';
import MatchDetails from '@/pages/matches/MatchDetails.tsx';
import NationalTeamDetails from '@/pages/national-teams/NationalTeamDetails.tsx';
import NationalTeams from '@/pages/national-teams/NationalTeams.tsx';
import NotFound from '@/pages/NotFound.tsx';
import Office from '@/pages/Office';
import PlayerDetails from '@/pages/players/PlayerDetails.tsx';
import Players from '@/pages/players/Players';
import Settings from '@/pages/Settings.tsx';
import StadiumDetails from '@/pages/stadiums/StadiumDetails.tsx';
import Stadiums from '@/pages/stadiums/Stadiums.tsx';
import Transfers from '@/pages/Transfers';
import { Route, Routes } from 'react-router';
import { MainLayout } from '../layouts/MainLayout';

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
            <Route path='national-teams' element={<NationalTeams />} />
            <Route path='/managers' element={<Managers />} />
            <Route path='/stadiums' element={<Stadiums />} />
            <Route path='/competitions' element={<Competitions />} />
            <Route path='/calendar' element={<Calendar />} />
            <Route path='/office' element={<Office />} />
            <Route path='/transfers' element={<Transfers />} />
            <Route path='/settings' element={<Settings />} />

            {/* Detalles de entidades */}
            <Route path='/clubs/:clubId' element={<ClubDetails />} />
            <Route path='/players/:playerId' element={<PlayerDetails />} />
            <Route path='/managers/:managerId' element={<ManagerDetails />} />
            <Route
              path='/competitions/:competitionId'
              element={<CompetitionDetails />}
            />
            <Route
              path='/competitions/:competitionId/editions/:editionId'
              element={<CompetitionEditionDetails />}
            />
            <Route path='/stadiums/:stadiumId' element={<StadiumDetails />} />
            <Route path='/matches/:matchId' element={<MatchDetails />} />
            <Route
              path='/national-teams/:nationalTeamId'
              element={<NationalTeamDetails />}
            />
          </Route>
        </Route>
      </Route>

      <Route path='*' element={<NotFound />} />
    </Routes>
  );
}
