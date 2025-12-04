// src/modules/notification/notification.controller.js
import { asyncHandler } from "../../core/utils/async-handler.js";
import * as service from "./notification.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

// Admin/system only endpoint
export const createNotificationController = asyncHandler(async (req, res) => {
  const payload = req.body;
  const notif = await service.createNotification({ ...payload, sendMail: payload.sendMail });
  return res.status(201).json(new ApiResponse(201, notif, "Notification created"));
});

// Get notifications for user
export const getNotificationsController = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { unread } = req.query;
  const notifications = await service.getNotificationsForUser(userId, { unreadOnly: unread === "true" });
  return res.status(200).json(new ApiResponse(200, notifications, "Notifications fetched"));
});

// Mark a notification as read
export const markAsReadController = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { id } = req.params;
  const notif = await service.markAsRead(userId, id);
  return res.status(200).json(new ApiResponse(200, notif, "Marked as read"));
});

// Mark all notifications as read
export const markAllReadController = asyncHandler(async (req, res) => {
  await service.markAllRead(req.user._id);
  return res.status(200).json(new ApiResponse(200, {}, "All notifications marked read"));
});

// Delete a notification
export const deleteNotificationController = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { id } = req.params;
  await service.deleteNotification(userId, id);
  return res.status(200).json(new ApiResponse(200, {}, "Notification deleted"));
});
