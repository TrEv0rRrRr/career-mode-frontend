import { AuthProvider } from './contexts/auth-context/AuthProvider.tsx';
import { CareerProvider } from './contexts/career-context/CareerProvider.tsx';
import { AppRoutes } from './routes';

function App() {
  return (
    <AuthProvider>
      <CareerProvider>
        <AppRoutes />
      </CareerProvider>
    </AuthProvider>
  );
}

export default App;
