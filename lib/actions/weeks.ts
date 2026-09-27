"use server";

import { revalidatePath } from "next/cache";
import { apiFetch, ApiError } from "@/lib/api/client";
import { sendBackSchema } from "@/lib/validation/weeks";
import type { ActionState } from "./types";

// personId and weekStart travel as hidden form fields, same reasoning as
// lib/actions/timesheet.ts - never bound with .bind().

export async function agreeWeek(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const personId = formData.get("personId");
  const weekStart = formData.get("weekStart");
  const teamId = formData.get("teamId");

  try {
    await apiFetch(`/api/people/${personId}/weeks/${weekStart}/agree`, { method: "POST" });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }

  revalidatePath(`/team/${teamId}/${personId}`);
  revalidatePath("/team");
  return { success: true, message: "Week agreed." };
}

export async function sendBackWeek(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const personId = formData.get("personId");
  const weekStart = formData.get("weekStart");
  const teamId = formData.get("teamId");

  const parsed = sendBackSchema.safeParse({ comment: formData.get("comment") });
  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    await apiFetch(`/api/people/${personId}/weeks/${weekStart}/send-back`, {
      method: "POST",
      body: parsed.data,
    });
  } catch (error) {
    return { success: false, message: messageFor(error) };
  }

  revalidatePath(`/team/${teamId}/${personId}`);
  revalidatePath("/team");
  return { success: true, message: "Week sent back." };
}

function messageFor(error: unknown): string {
  return error instanceof ApiError ? error.message : "Could not reach the server. Please try again.";
}
