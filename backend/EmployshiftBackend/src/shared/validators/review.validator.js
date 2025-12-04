import { z } from "zod";

export const createReviewSchema = z.object({
  companyId: z.string().min(1),
  rating: z.number().min(1).max(5),
  title: z.string().optional(),
  comment: z.string().optional(),
});
