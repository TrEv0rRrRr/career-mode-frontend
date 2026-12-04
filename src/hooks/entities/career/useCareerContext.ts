import {
  CareerContext,
  type CareerContextProps,
} from '@/contexts/career-context/CareerContext.tsx';
import { useContext } from 'react';

export const useCareerContext = (): CareerContextProps => {
  const context = useContext(CareerContext);
  if (!context) throw new Error('useTasks must be used within a TasksProvider');
  
  return context;
};

export default useCareerContext;
