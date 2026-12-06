import { z } from "zod";

export const apiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.boolean(),
    message: z.string(),
    data: dataSchema.optional(),
  });

export const joiningRoleSchema = z.enum(["founder", "builder", "curious"]);
export type JoiningRole = z.infer<typeof joiningRoleSchema>;

export const pullUpAChairSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter your college email address.")
    .email("Enter a valid email address."),
  role: joiningRoleSchema,
});

export type PullUpAChairInput = z.infer<typeof pullUpAChairSchema>;

export const pullUpAChairResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
  email: z.string().email().optional(),
  role: joiningRoleSchema.optional(),
  mocked: z.boolean().optional(),
});

export type PullUpAChairResponse = z.infer<typeof pullUpAChairResponseSchema>;
