import { asyncHandler } from "../../core/utils/async-handler.js";
import * as service from "./analytics.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

// Applications per job
export const getJobApplications = asyncHandler(async (req, res) => {
  const data = await service.getApplicationsPerJob();
  return res.status(200).json(new ApiResponse(200, data, "Job applications stats fetched"));
});

// Company stats (reviews, ratings, total jobs)
export const getCompanyStats = asyncHandler(async (req, res) => {
  const data = await service.getCompanyStats();
  return res.status(200).json(new ApiResponse(200, data, "Company stats fetched"));
});

// Top skills across jobs
export const getTopSkills = asyncHandler(async (req, res) => {
  const data = await service.getTopSkills();
  return res.status(200).json(new ApiResponse(200, data, "Top skills fetched"));
});

// User registration trends
export const getUserRegistrationTrends = asyncHandler(async (req, res) => {
  const data = await service.getUserTrends();
  return res.status(200).json(new ApiResponse(200, data, "User registration trends fetched"));
});
