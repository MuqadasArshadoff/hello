// src/modules/chat/message.controller.js
import { asyncHandler } from "../../core/utils/async-handler.js";
import * as service from "./message.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

export const sendMessageController = asyncHandler(async (req, res) => {
  const senderId = req.user._id;
  const { receiverId, text, attachments } = req.body;
  const msg = await service.sendMessage(senderId, receiverId, text, attachments || []);
  return res.status(201).json(new ApiResponse(201, msg, "Message sent"));
});

export const getMessagesController = asyncHandler(async (req, res) => {
  const { conversationId } = req.params;
  const messages = await service.getConversationMessages(conversationId);
  return res.status(200).json(new ApiResponse(200, messages, "Messages fetched"));
});

export const getConversationsController = asyncHandler(async (req, res) => {
  const convs = await service.getUserConversations(req.user._id);
  return res.status(200).json(new ApiResponse(200, convs, "Conversations fetched"));
});
