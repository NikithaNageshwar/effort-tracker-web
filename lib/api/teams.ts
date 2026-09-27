import { apiFetch } from "./client";
import type { TeamResponse, TeamWeekStatusResponse } from "./types";

export async function getTeams(): Promise<TeamResponse[]> {
  return apiFetch<TeamResponse[]>("/api/teams");
}

export async function getTeam(teamId: number): Promise<TeamResponse> {
  return apiFetch<TeamResponse>(`/api/teams/${teamId}`);
}

export async function getTeamWeekStatus(teamId: number, weekStart: string): Promise<TeamWeekStatusResponse[]> {
  return apiFetch<TeamWeekStatusResponse[]>(`/api/teams/${teamId}/weeks?weekStart=${weekStart}`);
}
