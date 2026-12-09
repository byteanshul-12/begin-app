import { z } from "zod";
import collegesRaw from "../../../shared/colleges.json" with { type: "json" };

/**
 * Common reusable Zod validation primitives across Begin modules.
 */

export const COLLEGES_LIST = collegesRaw as Array<{ name: string; city: string }>;
export const ALLOWED_COLLEGE_NAMES = collegesRaw.map((c) => c.name);

export const collegeSchema = z
  .string()
  .trim()
  .refine((val) => ALLOWED_COLLEGE_NAMES.includes(val), {
    message: "Please select a college from the list.",
  });

export const STARTUP_STAGES = ["Idea", "Building", "Launched", "Users"] as const;
export const startupStageSchema = z.enum(STARTUP_STAGES);

export const objectIdSchema = z
  .string()
  .min(1, "ID is required")
  .regex(/^[0-9a-fA-F]{24}$/, "Invalid identifier format");

export const idParamSchema = z.object({
  id: objectIdSchema,
});

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .email("Please provide a valid email address");

export const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});
