import { createContext } from 'react';

export type CareerContextProps = {
  id: number;
  handleSelection: () => void;
};

export const CareerContext = createContext<CareerContextProps | undefined>(
  undefined,
);
