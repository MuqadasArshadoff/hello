import { z } from "zod";

export const jobSchema = z.object({
  companyId: z.string().min(1),
  title: z.string().min(3),
  description: z.string().min(5),
  location: z.string().min(2),
  jobMode: z.enum(["onsite", "remote", "hybrid"]),
  salaryAmount: z.number(),
  salaryType: z.enum(["monthly", "weekly", "daily", "hourly"]),
  skillsRequired: z.string().optional(),
});
