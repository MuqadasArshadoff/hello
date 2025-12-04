import { asyncHandler } from "../../core/utils/async-handler.js";
import * as service from "./jobApplier.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

export const createProfile = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const resumeFileName = req.file ? req.file.filename : null;
  const bodyData = { ...req.body };

  if (bodyData.skills && typeof bodyData.skills === "string") {
    bodyData.skills = bodyData.skills.split(",").map((s) => s.trim());
  }

  const profile = await service.createJobApplierProfile(userId, bodyData, resumeFileName);
  return res.status(201).json(new ApiResponse(201, profile, "Job applier profile created."));
});

export const updateProfile = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const resumeFileName = req.file ? req.file.filename : null;
  const bodyData = { ...req.body };

  if (bodyData.skills && typeof bodyData.skills === "string") {
    bodyData.skills = bodyData.skills.split(",").map((s) => s.trim());
  }

  const updated = await service.updateJobApplierProfile(userId, bodyData, resumeFileName);
  return res.status(200).json(new ApiResponse(200, updated, "Profile updated successfully."));
});

export const getMyProfile = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const profile = await service.getJobApplierProfile(userId);
  return res.status(200).json(new ApiResponse(200, profile, "Profile fetched successfully."));
});
