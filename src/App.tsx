import { CareerProvider } from './contexts/career-context/CareerProvider.tsx';
import { AppRoutes } from './routes';

function App() {
  return (
    <CareerProvider>
      <AppRoutes />
    </CareerProvider>
  );
}

export default App;
