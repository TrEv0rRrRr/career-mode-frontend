import useAuthContext from '@/hooks/auth/useAuthContext.ts';
import { useCareer } from '@/hooks/entities/career/useCareer.ts';
import { useCareers } from '@/hooks/entities/career/useCareers.ts';
import { useState, type ReactNode } from 'react';
import { CareerContext } from './CareerContext.tsx';

const CAREER_STORAGE_KEY = 'careerId';

export const CareerProvider = ({ children }: { children: ReactNode }) => {
  const { token } = useAuthContext();

  const [storedCareerId, setStoredCareerId] = useState<number | undefined>(
    () => {
      const stored = localStorage.getItem(CAREER_STORAGE_KEY);
      return stored ? Number(stored) : undefined;
    },
  );

  const {
    data: careers,
    isLoading: isCareersLoading,
    isError: isCareersError,
  } = useCareers(!!token);

  // Validamos que la carrera guardada siga perteneciendo al usuario.
  const selectedCareerId = careers?.some(
    (career) => career.id === storedCareerId,
  )
    ? storedCareerId
    : careers?.[0]?.id;

  const { data: career, isLoading: isCareerLoading } =
    useCareer(selectedCareerId);

  const setCareerId = (id: number) => {
    setStoredCareerId(id);
    localStorage.setItem(CAREER_STORAGE_KEY, String(id));
  };

  const value = {
    careers,
    career,
    careerId: selectedCareerId,
    setCareerId,
    isLoading: isCareersLoading || isCareerLoading,
    isCareersError,
  };

  return (
    <CareerContext.Provider value={value}>{children}</CareerContext.Provider>
  );
};
