import { asyncHandler } from "../../core/utils/async-handler.js";
import * as appService from "./application.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

export const applyJob = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { jobId } = req.body;
  const application = await appService.applyForJob(userId, jobId);
  return res.status(201).json(new ApiResponse(201, application, "Applied successfully"));
});

export const getApplicants = asyncHandler(async (req, res) => {
  const { jobId } = req.params;
  const apps = await appService.getApplicantsForJob(jobId, req.user._id);
  return res.status(200).json(new ApiResponse(200, apps, "Applicants fetched successfully"));
});

export const updateStatus = asyncHandler(async (req, res) => {
  const { applicationId } = req.params;
  const { status } = req.body;
  const app = await appService.updateApplicationStatus(applicationId, status, req.user._id);
  return res.status(200).json(new ApiResponse(200, app, "Application status updated"));
});
