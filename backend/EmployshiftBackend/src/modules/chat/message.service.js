// src/modules/chat/message.service.js
import Conversation from "../../models/message.model.js";
import Message from "../../models/message.model.js";
import { ApiError } from "../../core/utils/api-error.js";


export const getOrCreateConversation = async (userA, userB) => {
  let conv = await Conversation.findOne({ participants: { $all: [userA, userB] } });
  if (!conv) conv = await Conversation.create({ participants: [userA, userB] });
  return conv;
};

export const sendMessage = async (senderId, receiverId, text, attachments = []) => {
  const conv = await getOrCreateConversation(senderId, receiverId);
  const message = await Message.create({
    conversationId: conv._id,
    senderId,
    receiverId,
    text,
    attachments,
  });
  conv.lastMessage = message._id;
  await conv.save();
  return message;
};

export const getConversationMessages = async (conversationId, limit = 50, skip = 0) => {
  const messages = await Message.find({ conversationId }).sort({ createdAt: 1 }).skip(skip).limit(limit);
  return messages;
};

export const getUserConversations = async (userId) => {
  const convs = await Conversation.find({ participants: userId })
    .populate({
      path: "lastMessage",
      populate: { path: "senderId", select: "userName userEmail" },
    })
    .sort({ updatedAt: -1 });
  return convs;
};

// Zod schema for validation
import { z } from "zod";

export const sendMessageSchema = z.object({
  receiverId: z.string().min(1),
  text: z.string().min(1),
  attachments: z.array(z.string()).optional(),
});
