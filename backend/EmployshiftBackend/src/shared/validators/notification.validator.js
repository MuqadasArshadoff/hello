import { z } from "zod";

export const createNotificationSchema = z.object({
  userId: z.string().min(1),
  type: z.enum(["job","application","company","system"]).optional(),
  title: z.string().min(1),
  message: z.string().min(1),
  data: z.any().optional(),
});
