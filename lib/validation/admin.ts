import { z } from "zod";

// Every schema here mirrors its matching backend request DTO's Bean
// Validation constraints - keep both sides in sync if either changes.

export const personCreateSchema = z.object({
  fullName: z.string().min(1, "Full name is required").max(200),
  email: z.string().min(1, "Email is required").email("Enter a valid email address").max(320),
  password: z.string().min(8, "Must be at least 8 characters").max(100),
  role: z.enum(["ADMIN", "MEMBER"], { message: "Choose a role" }),
});

export const personUpdateSchema = z.object({
  fullName: z.string().min(1, "Full name is required").max(200),
  role: z.enum(["ADMIN", "MEMBER"], { message: "Choose a role" }),
  active: z.enum(["true", "false"]).transform((v) => v === "true"),
});

export const projectCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
});

export const projectUpdateSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  active: z.enum(["true", "false"]).transform((v) => v === "true"),
});

export const taskCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
});

export const taskUpdateSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  active: z.enum(["true", "false"]).transform((v) => v === "true"),
});

export const teamCreateSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  managerPersonId: z.coerce.number({ message: "Choose a manager" }).int().positive(),
});

export const teamUpdateSchema = teamCreateSchema;

export const addMemberSchema = z.object({
  personId: z.coerce.number({ message: "Choose a person" }).int().positive(),
});
