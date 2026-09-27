import { apiFetch } from "./client";
import type { WeekViewResponse } from "./types";

export async function getWeekView(weekStart: string): Promise<WeekViewResponse> {
  return apiFetch<WeekViewResponse>(`/api/time-entries/week?weekStart=${weekStart}`);
}

// The manager's view of a specific team member's week - same shape as
// getWeekView, different endpoint (the backend authorizes this one by
// checking the caller manages that person's team).
export async function getPersonWeekView(personId: number, weekStart: string): Promise<WeekViewResponse> {
  return apiFetch<WeekViewResponse>(`/api/people/${personId}/weeks/${weekStart}`);
}
