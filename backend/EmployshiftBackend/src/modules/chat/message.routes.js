// src/modules/chat/message.routes.js
import express from "express";
import { validate } from "../../core/middleware/validate.js"; // optional
import {
  sendMessageController,
  getMessagesController,
  getConversationsController,
} from "./message.controller.js";
import { sendMessageSchema } from "./message.service.js"; // zod schema
import { isLoggedIn } from "../../core/middleware/auth.js";

const router = express.Router();

// Send message
router.post("/send", isLoggedIn, validate(sendMessageSchema), sendMessageController);

// Get messages of a conversation
router.get("/conversation/:conversationId", isLoggedIn, getMessagesController);

// Get all conversations of the logged-in user
router.get("/conversations", isLoggedIn, getConversationsController);

export default router;
