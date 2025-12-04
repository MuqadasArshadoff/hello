import { z } from "zod";

export const registerSchema = z.object({
  userName: z.string({ required_error: "User name required" }).min(3),
  userEmail: z.string({ required_error: "Email required" }).email(),
  userPassword: z.string({ required_error: "Password required" }).min(6),
  userRole: z.enum(["job-applier", "company-owner", "admin"]).optional(),
});

export const loginSchema = z.object({
  userEmail: z.string({ required_error: "Email required" }).email(),
  userPassword: z.string({ required_error: "Password required" }).min(6),
});

export const forgotPasswordSchema = z.object({
  userEmail: z.string().email(),
});

export const resetPasswordSchema = z.object({
  userPassword: z.string().min(6),
});
