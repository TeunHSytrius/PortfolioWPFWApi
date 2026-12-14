import { createContext } from "react";
import type { CurrentUser } from "../api/authApi";

export interface AuthContextType {
  user: CurrentUser | null;
  isLoading: boolean;
  error: string | null;
  refreshUser: () => Promise<void>;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
