import { z } from "zod";

export const adminRegisterSchema = z.object({
  adminName: z.string().min(2, "Name required"),
  adminEmail: z.string().email("Valid email required"),
  adminPassword: z.string().min(6, "Password must be at least 6 chars")
});

export const adminLoginSchema = z.object({
  adminEmail: z.string().email(),
  adminPassword: z.string().min(1),
});
