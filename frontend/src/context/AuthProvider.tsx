import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getCurrentUser,
  logout as logoutApi,
  type CurrentUser,
} from "../api/authApi";
import { ApiError } from "../api/client";
import { AuthContext } from "./AuthContext";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshUser = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const currentUser = await getCurrentUser();
      setUser(currentUser);
    } catch (error) {
      setUser(null);

      if (error instanceof ApiError && error.status === 401) {
        return;
      }

      setError("De gebruikersstatus kon niet worden opgehaald.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await logoutApi();
    setUser(null);
    setError(null);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function initializeAuth() {
      try {
        const currentUser = await getCurrentUser(controller.signal);

        if (!controller.signal.aborted) {
          setUser(currentUser);
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setUser(null);

        if (error instanceof ApiError && error.status === 401) {
          return;
        }

        setError("De gebruikersstatus kon niet worden opgehaald.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void initializeAuth();

    return () => controller.abort();
  }, []);

  const contextValue = useMemo(
    () => ({
      user,
      isLoading,
      error,
      refreshUser,
      logout,
    }),
    [user, isLoading, error, refreshUser, logout],
  );

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
}
