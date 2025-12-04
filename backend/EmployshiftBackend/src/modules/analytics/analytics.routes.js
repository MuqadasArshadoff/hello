import { Router } from "express";
import { isLoggedIn, isAdmin } from "../../core/middleware/auth.js";
import {
  getJobApplications,
  getCompanyStats,
  getTopSkills,
  getUserRegistrationTrends,
} from "./analytics.controller.js";

const router = Router();

// Admin only routes
router.get("/jobs-applications", isLoggedIn, isAdmin, getJobApplications);
router.get("/company-stats", isLoggedIn, isAdmin, getCompanyStats);
router.get("/top-skills", isLoggedIn, isAdmin, getTopSkills);
router.get("/user-trends", isLoggedIn, isAdmin, getUserRegistrationTrends);

export default router;
