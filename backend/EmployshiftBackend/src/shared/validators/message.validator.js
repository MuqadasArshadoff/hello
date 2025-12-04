import { z } from "zod";

export const sendMessageSchema = z.object({
  receiverId: z.string().min(1),
  text: z.string().min(1),
  attachments: z.array(z.string()).optional(),
});
