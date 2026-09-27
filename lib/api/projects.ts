import { apiFetch } from "./client";
import type { ProjectResponse, ProjectWithTasks, TaskResponse } from "./types";

export async function getProjectsWithTasks(): Promise<ProjectWithTasks[]> {
  const projects = await apiFetch<ProjectResponse[]>("/api/projects");
  const active = projects.filter((p) => p.active);

  return Promise.all(
    active.map(async (project) => {
      const tasks = await apiFetch<TaskResponse[]>(`/api/projects/${project.id}/tasks`);
      return { ...project, tasks: tasks.filter((t) => t.active) };
    }),
  );
}

// For admin screens - every project/task regardless of active status, so
// a deactivated one can still be found and reactivated.
export async function getAllProjects(): Promise<ProjectResponse[]> {
  return apiFetch<ProjectResponse[]>("/api/projects");
}

export async function getProject(projectId: number): Promise<ProjectResponse> {
  return apiFetch<ProjectResponse>(`/api/projects/${projectId}`);
}

export async function getAllTasks(projectId: number): Promise<TaskResponse[]> {
  return apiFetch<TaskResponse[]>(`/api/projects/${projectId}/tasks`);
}
