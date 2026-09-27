"use server";

import { redirect } from "next/navigation";
import { apiFetch, ApiError } from "@/lib/api/client";
import { setSessionCookie, clearSessionCookie } from "@/lib/api/session";
import { loginSchema } from "@/lib/validation/auth";
import type { ActionState } from "./types";

interface LoginResponse {
  token: string;
  personId: number;
  fullName: string;
  email: string;
  role: "ADMIN" | "MEMBER";
}

export async function login(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  let response: LoginResponse;
  try {
    response = await apiFetch<LoginResponse>("/api/auth/login", {
      method: "POST",
      body: parsed.data,
    });
  } catch (error) {
    if (error instanceof ApiError) {
      return { success: false, message: error.message };
    }
    return { success: false, message: "Could not reach the server. Please try again." };
  }

  await setSessionCookie(response.token);
  redirect("/");
}

export async function logout(): Promise<void> {
  await clearSessionCookie();
  redirect("/login");
}
