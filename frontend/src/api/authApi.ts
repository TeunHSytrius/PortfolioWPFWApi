import { apiGet, apiPost, apiPut } from "./client";

interface AuthCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  message: string;
  userId?: string;
  email?: string;
  userName?: string;
}

export interface CurrentUser {
  userId: string;
  email: string | null;
  userName: string | null;
  roles: string[];
}

export function login(credentials: AuthCredentials): Promise<AuthResponse> {
  return apiPost<AuthResponse>("/api/auth/login", credentials);
}

export function register(credentials: AuthCredentials): Promise<AuthResponse> {
  return apiPost<AuthResponse>("/api/auth/register", credentials);
}

export function getCurrentUser(signal?: AbortSignal): Promise<CurrentUser> {
  return apiGet<CurrentUser>("/api/auth/me", signal);
}

export function updateUserName(
  userName: string,
  currentPassword: string,
): Promise<AuthResponse> {
  return apiPut<AuthResponse>("/api/auth/me", {
    userName,
    currentPassword,
  });
}

export function changePassword(
  currentPassword: string,
  newPassword: string,
): Promise<{ message: string }> {
  return apiPost<{ message: string }>("/api/auth/change-password", {
    currentPassword,
    newPassword,
  });
}

export function logout(): Promise<void> {
  return apiPost<void>("/api/auth/logout");
}
