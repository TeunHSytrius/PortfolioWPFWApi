import { apiDelete, apiGet, apiPost, apiPut } from "./client";

import type { Blogpost } from "../types/Blogpost";

export interface BlogpostWriteData {
  title: string;
  content: string;
  publicationDate: string;
}

export function getBlogposts(signal?: AbortSignal): Promise<Blogpost[]> {
  return apiGet<Blogpost[]>("/api/blogposts", signal);
}

export function getBlogpostById(
  id: number,
  signal?: AbortSignal,
): Promise<Blogpost> {
  return apiGet<Blogpost>(`/api/blogposts/${id}`, signal);
}

export function createBlogpost(blogpost: BlogpostWriteData): Promise<Blogpost> {
  return apiPost<Blogpost>("/api/blogposts", blogpost);
}

export function updateBlogpost(
  id: number,
  blogpost: BlogpostWriteData,
): Promise<void> {
  return apiPut<void>(`/api/blogposts/${id}`, blogpost);
}

export function deleteBlogpost(id: number): Promise<void> {
  return apiDelete<void>(`/api/blogposts/${id}`);
}
