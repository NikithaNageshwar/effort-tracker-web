import { z } from "zod";

// Mirrors the backend's LoginRequest constraints (@NotBlank @Email on
// email, @NotBlank on password) - keep both sides in sync if either
// changes.
export const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});
