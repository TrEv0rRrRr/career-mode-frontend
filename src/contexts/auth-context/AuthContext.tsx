import { createContext } from 'react';

export type AuthContextProps = {
  userId: number | null;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextProps | undefined>(
  undefined,
);
