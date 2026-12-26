import { useCareer } from '@/hooks/entities/career/useCareer.ts';
import { useState, type ReactNode } from 'react';
import { CareerContext } from './CareerContext.tsx';

export const CareerProvider = ({ children }: { children: ReactNode }) => {
  const [careerId, setCareerId] = useState<number | undefined>(undefined);

  const { data: career, isLoading } = useCareer(careerId);

  const value = {
    career,
    careerId,
    setCareerId,
    isLoading,
  };

  return (
    <CareerContext.Provider value={value}>{children}</CareerContext.Provider>
  );
};
