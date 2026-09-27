"use server";

import { revalidatePath } from "next/cache";
import { apiFetch, ApiError } from "@/lib/api/client";
import {
  addMemberSchema,
  personCreateSchema,
  personUpdateSchema,
  projectCreateSchema,
  projectUpdateSchema,
  taskCreateSchema,
  taskUpdateSchema,
  teamCreateSchema,
  teamUpdateSchema,
} from "@/lib/validation/admin";
import type { ActionState } from "./types";

// Every id (person/project/task/team) travels as a hidden form field, same
// reasoning as lib/actions/timesheet.ts - never bound with .bind().

// ---- People ----

export async function createPerson(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = personCreateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch("/api/people", { method: "POST", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/people");
  return { success: true, message: "Person created." };
}

export async function updatePerson(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const id = formData.get("id");
  const parsed = personUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch(`/api/people/${id}`, { method: "PATCH", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/people");
  return { success: true, message: "Person updated." };
}

// ---- Projects ----

export async function createProject(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = projectCreateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch("/api/projects", { method: "POST", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/projects");
  return { success: true, message: "Project created." };
}

export async function updateProject(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const id = formData.get("id");
  const parsed = projectUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch(`/api/projects/${id}`, { method: "PATCH", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/projects");
  return { success: true, message: "Project updated." };
}

// ---- Tasks ----

export async function createTask(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const projectId = formData.get("projectId");
  const parsed = taskCreateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch(`/api/projects/${projectId}/tasks`, { method: "POST", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath(`/admin/projects/${projectId}/tasks`);
  return { success: true, message: "Task created." };
}

export async function updateTask(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const projectId = formData.get("projectId");
  const taskId = formData.get("taskId");
  const parsed = taskUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch(`/api/projects/${projectId}/tasks/${taskId}`, { method: "PATCH", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath(`/admin/projects/${projectId}/tasks`);
  return { success: true, message: "Task updated." };
}

// ---- Teams ----

export async function createTeam(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = teamCreateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch("/api/teams", { method: "POST", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/teams");
  return { success: true, message: "Team created." };
}

export async function updateTeam(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const id = formData.get("id");
  const parsed = teamUpdateSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch(`/api/teams/${id}`, { method: "PATCH", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/teams");
  return { success: true, message: "Team updated." };
}

export async function addTeamMember(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const teamId = formData.get("teamId");
  const parsed = addMemberSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { success: false, message: "Please fix the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors };
  }
  try {
    await apiFetch(`/api/teams/${teamId}/members`, { method: "POST", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/teams");
  return { success: true, message: "Member added." };
}

export async function removeTeamMember(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const teamId = formData.get("teamId");
  const personId = formData.get("personId");
  try {
    await apiFetch(`/api/teams/${teamId}/members/${personId}`, { method: "DELETE" });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }
  revalidatePath("/admin/teams");
  return { success: true, message: "Member removed." };
}

function messageFor(error: unknown): string {
  return error instanceof ApiError ? error.message : "Could not reach the server. Please try again.";
}
