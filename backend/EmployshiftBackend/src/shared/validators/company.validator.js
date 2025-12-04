import { z } from "zod";

export const createCompanySchema = z.object({
  name: z.string({ required_error: "Company name required" }).min(2),
  description: z.string().optional(),
});
