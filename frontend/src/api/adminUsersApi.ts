import { apiGet, apiPut, apiDelete } from "./client";

export type ManagedRole = "Bezoeker" | "Moderator" | "Admin";

export interface AdminUser {
  id: string;
  email: string | null;
  userName: string | null;
  roles: string[];
  emailConfirmed: boolean;
  isLockedOut: boolean;
  lockoutEnabled: boolean;
  lockoutEnd: string | null;
  accessFailedCount: number;
  isCurrentUser: boolean;
}

export function getAdminUsers(signal?: AbortSignal): Promise<AdminUser[]> {
  return apiGet<AdminUser[]>("/api/admin/users", signal);
}

export function updateAdminUserRole(
  userId: string,
  role: ManagedRole,
): Promise<AdminUser> {
  return apiPut<AdminUser>(
    `/api/admin/users/${encodeURIComponent(userId)}/role`,
    { role },
  );
}

export function lockAdminUser(userId: string): Promise<AdminUser> {
  return apiPut<AdminUser>(
    `/api/admin/users/${encodeURIComponent(userId)}/lock`,
    undefined,
  );
}

export function unlockAdminUser(userId: string): Promise<AdminUser> {
  return apiPut<AdminUser>(
    `/api/admin/users/${encodeURIComponent(userId)}/unlock`,
    undefined,
  );
}

export function deleteAdminUser(userId: string): Promise<void> {
  return apiDelete<void>(`/api/admin/users/${encodeURIComponent(userId)}`);
}
