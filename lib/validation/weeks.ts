import { z } from "zod";

// Mirrors com.efforttracker.api.timesheets.dto.SendBackRequest.
export const sendBackSchema = z.object({
  comment: z.string().min(1, "A comment is required").max(1000, "Keep it under 1000 characters"),
});
