import {
  AuthContext,
  type AuthContextProps,
} from '@/contexts/auth-context/AuthContext.tsx';
import { useContext } from 'react';

export const useAuthContext = (): AuthContextProps => {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error('useAuthContext must be used within a AuthProvider');

  return context;
};

export default useAuthContext;
