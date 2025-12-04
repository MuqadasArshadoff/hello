import JobApplier from "../../models/JobApplier.model.js";
import { ApiError } from "../../core/utils/api-error.js";

export const createJobApplierProfile = async (userId, data, resumePath = null) => {
  const exists = await JobApplier.findOne({ userId });
  if (exists) throw new ApiError(400, "Profile already exists");

  const profile = await JobApplier.create({ userId, ...data, resume: resumePath });
  return profile;
};

export const updateJobApplierProfile = async (userId, data, resumePath = null) => {
  const updateData = { ...data };
  if (resumePath) updateData.resume = resumePath;

  const updated = await JobApplier.findOneAndUpdate({ userId }, updateData, { new: true });
  if (!updated) throw new ApiError(404, "Profile not found");

  return updated;
};

export const getJobApplierProfile = async (userId) => {
  const profile = await JobApplier.findOne({ userId });
  if (!profile) throw new ApiError(404, "Profile not found");

  return profile;
};
