import { apiFetch } from "./client";
import type { PersonResponse } from "./types";

// Admin-only on the backend - only ever call this from pages under
// /admin, which middleware already restricts to the ADMIN role.
export async function getPeople(): Promise<PersonResponse[]> {
  return apiFetch<PersonResponse[]>("/api/people");
}
