import { z } from "zod";

export const bookmarkSchema = z.object({
  jobId: z.string({ required_error: "jobId required" }).min(1),
});
