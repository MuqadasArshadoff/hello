import { z } from "zod";

export const applySchema = z.object({
  jobId: z.string().min(1),
});
