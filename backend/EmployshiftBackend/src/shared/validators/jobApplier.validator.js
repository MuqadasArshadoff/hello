import { z } from "zod";

export const jobApplierSchema = z.object({
  fullName: z.string().min(3),
  phone: z.string().min(7),
  city: z.string().min(2),
  experience: z.string().optional(),
  resume: z.string().optional(),
  skills: z.string().optional(),
  education: z.string().optional(),
});
