"use server";

import { revalidatePath } from "next/cache";
import { apiFetch, ApiError } from "@/lib/api/client";
import { timeEntrySchema, duplicateEntrySchema } from "@/lib/validation/timesheet";
import type { ActionState } from "./types";

// Every action here reads its target id from a hidden <input>, never from
// a bound parameter - a Server Action bound with .bind() and used with
// useActionState inside a <form> hung the dev server indefinitely on this
// project before, with the backend call itself completing fine. Hidden
// fields side-step it entirely.

export async function createTimeEntry(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = timeEntrySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await apiFetch("/api/time-entries", { method: "POST", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }

  revalidatePath("/timesheet");
  return { success: true, message: "Entry added." };
}

export async function updateTimeEntry(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const id = formData.get("id");
  const parsed = timeEntrySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await apiFetch(`/api/time-entries/${id}`, { method: "PUT", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }

  revalidatePath("/timesheet");
  return { success: true, message: "Entry updated." };
}

export async function deleteTimeEntry(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const id = formData.get("id");

  try {
    await apiFetch(`/api/time-entries/${id}`, { method: "DELETE" });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }

  revalidatePath("/timesheet");
  return { success: true, message: "Entry deleted." };
}

export async function duplicateTimeEntry(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const id = formData.get("id");
  const parsed = duplicateEntrySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await apiFetch(`/api/time-entries/${id}/duplicate`, { method: "POST", body: parsed.data });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }

  revalidatePath("/timesheet");
  return { success: true, message: "Entry duplicated." };
}

export async function submitWeek(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const weekStart = formData.get("weekStart");

  try {
    await apiFetch(`/api/weeks/${weekStart}/submit`, { method: "POST" });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }

  revalidatePath("/timesheet");
  return { success: true, message: "Week submitted." };
}

function messageFor(error: unknown): string {
  return error instanceof ApiError ? error.message : "Could not reach the server. Please try again.";
}
