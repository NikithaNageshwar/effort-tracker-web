import { apiFetch } from "./client";
import type { ReportResponse } from "./types";

export interface ReportFilters {
  from: string;
  to: string;
  personId?: number;
  teamId?: number;
  projectId?: number;
  weekState?: string;
}

export function toQueryString(filters: ReportFilters): string {
  const params = new URLSearchParams();
  params.set("from", filters.from);
  params.set("to", filters.to);
  if (filters.personId) params.set("personId", String(filters.personId));
  if (filters.teamId) params.set("teamId", String(filters.teamId));
  if (filters.projectId) params.set("projectId", String(filters.projectId));
  if (filters.weekState) params.set("weekState", filters.weekState);
  return params.toString();
}

export async function getReport(filters: ReportFilters): Promise<ReportResponse> {
  return apiFetch<ReportResponse>(`/api/reports?${toQueryString(filters)}`);
}
