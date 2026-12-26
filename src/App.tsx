import { BrowserRouter } from 'react-router';
import { AuthProvider } from './contexts/auth-context/AuthProvider.tsx';
import { CareerProvider } from './contexts/career-context/CareerProvider.tsx';
import { AppRoutes } from './routes';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <CareerProvider>
          <AppRoutes />
        </CareerProvider>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
