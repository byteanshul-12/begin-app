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

export const otpPurposeSchema = z.enum(["SIGNUP", "LOGIN"]);
export type OtpPurpose = z.infer<typeof otpPurposeSchema>;

export const sendOtpSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address."),
  purpose: otpPurposeSchema,
});
export type SendOtpInput = z.infer<typeof sendOtpSchema>;

export const verifyOtpSchema = z.object({
  email: z.string().trim().email("Enter a valid email address."),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Enter the 6-digit code."),
  purpose: otpPurposeSchema,
});
export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

export const authUserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  role: z.enum(["USER", "ADMIN"]),
  isEmailVerified: z.boolean(),
  profileImageUrl: z.string(),
  isOnboarded: z.boolean(),
});
export type AuthUser = z.infer<typeof authUserSchema>;

export interface AuthApiResponse {
  success: boolean;
  message: string;
}

export interface VerifyOtpResponse extends AuthApiResponse {
  isOnboarded?: boolean;
  nextStep?: "/" | "/onboarding/role";
}

export interface AuthMeResponse {
  success: boolean;
  user?: AuthUser;
  message?: string;
}
