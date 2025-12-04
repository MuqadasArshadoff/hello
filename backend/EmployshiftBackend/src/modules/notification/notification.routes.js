import { Router } from "express";
import {
  createNotificationController,
  getNotificationsController,
  markAsReadController,
  markAllReadController,
  deleteNotificationController
} from "./notification.controller.js";

import { isLoggedIn, isAdmin } from "../../core/middleware/auth.js"; // ✅ now works

const router = Router();

// Admin-only routes
router.post("/", isLoggedIn, isAdmin, createNotificationController);
router.get("/", isLoggedIn, isAdmin, getNotificationsController);

// User routes
router.get("/me", isLoggedIn, getNotificationsController);
router.patch("/read/:id", isLoggedIn, markAsReadController);
router.patch("/read-all", isLoggedIn, markAllReadController);
router.delete("/:id", isLoggedIn, deleteNotificationController);

export default router;
