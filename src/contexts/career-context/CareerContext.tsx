import type { Career } from '@/entities/career.ts';
import { createContext } from 'react';

export type CareerContextProps = {
  careerId: number | undefined;
  careers: Career[] | undefined;
  setCareerId: (id: number | undefined) => void;
  career: Career | undefined;
  isLoading: boolean;
  isCareersError: boolean;
};

export const CareerContext = createContext<CareerContextProps | undefined>(
  undefined,
);
