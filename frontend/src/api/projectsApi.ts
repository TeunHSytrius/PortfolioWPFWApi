import { apiDelete, apiGet, apiPost, apiPut } from "./client";

import type { Project } from "../types/Project";

export interface ProjectWriteData {
  title: string;
  description: string;
  tags: string[];
  goal: string;
  learned: string;
}

export function getProjects(signal?: AbortSignal): Promise<Project[]> {
  return apiGet<Project[]>("/api/projects", signal);
}

export function getProjectById(
  id: number,
  signal?: AbortSignal,
): Promise<Project> {
  return apiGet<Project>(`/api/projects/${id}`, signal);
}

export function createProject(project: ProjectWriteData): Promise<Project> {
  return apiPost<Project>("/api/projects", project);
}

export function updateProject(
  id: number,
  project: ProjectWriteData,
): Promise<void> {
  return apiPut<void>(`/api/projects/${id}`, project);
}

export function deleteProject(id: number): Promise<void> {
  return apiDelete<void>(`/api/projects/${id}`);
}
