import { apiGet } from "./client";
import type { Project } from "../types/Project";

export function getProjects(signal?: AbortSignal): Promise<Project[]> {
  return apiGet<Project[]>("/api/projects", signal);
}

export function getProjectById(
  id: number,
  signal?: AbortSignal,
): Promise<Project> {
  return apiGet<Project>(`/api/projects/${id}`, signal);
}
