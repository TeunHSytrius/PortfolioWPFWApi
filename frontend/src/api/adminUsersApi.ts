import { apiGet, apiPut } from "./client";

export type ManagedRole = "Bezoeker" | "Moderator" | "Admin";

export interface AdminUser {
  id: string;
  email: string | null;
  userName: string | null;
  roles: string[];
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
