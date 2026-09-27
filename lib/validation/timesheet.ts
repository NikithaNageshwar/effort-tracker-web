import { z } from "zod";

// Mirrors com.efforttracker.api.timesheets.dto.TimeEntryRequest's Bean
// Validation constraints exactly - if either side's rule changes, change
// the other too, or they silently drift apart.
export const timeEntrySchema = z.object({
  entryDate: z.string().min(1, "Date is required"),
  projectId: z.coerce.number({ message: "Choose a project" }).int().positive(),
  taskId: z.coerce.number({ message: "Choose a task" }).int().positive(),
  hours: z.coerce
    .number({ message: "Enter the hours worked" })
    .min(0.25, "Must be at least 0.25 hours")
    .max(24, "Can't be more than 24 hours"),
  description: z.string().min(1, "Description is required").max(1000, "Keep it under 1000 characters"),
  workState: z.enum(["IN_PROGRESS", "FINISHED"], { message: "Choose a state" }),
});

export const duplicateEntrySchema = z.object({
  entryDate: z.string().min(1, "Date is required"),
});
