import { useState, type ReactNode } from 'react';
import { CareerContext } from './CareerContext.tsx';

export const CareerProvider = ({ children }: { children: ReactNode }) => {
  const [careerId, setCareerId] = useState<number>(0);

  const handleSelection = () => setCareerId(1);

  const value = {
    id: careerId,
    handleSelection,
  };

  return (
    <CareerContext.Provider value={value}>{children}</CareerContext.Provider>
  );
};
