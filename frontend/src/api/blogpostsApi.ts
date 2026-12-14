import { apiGet } from "./client";
import type { Blogpost } from "../types/Blogpost";

export function getBlogposts(signal?: AbortSignal): Promise<Blogpost[]> {
  return apiGet<Blogpost[]>("/api/blogposts", signal);
}

export function getBlogpostById(
  id: number,
  signal?: AbortSignal,
): Promise<Blogpost> {
  return apiGet<Blogpost>(`/api/blogposts/${id}`, signal);
}
