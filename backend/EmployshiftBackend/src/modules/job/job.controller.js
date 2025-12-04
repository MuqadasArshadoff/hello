import { asyncHandler } from "../../core/utils/async-handler.js";
import * as jobService from "./job.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";
import Job from "../../models/job.model.js";

export const createJob = asyncHandler(async (req, res) => {
  const user = req.user;

  console.log(user)
  if ( user.userRole !== "company-owner") {
    return res.status(403).json({ status: 403, message: "Only company owners can post jobs" });
  }
  const payload = req.body;
  console.log(payload.companyId)
  const job = await jobService.createJob(payload.companyId, payload);
  return res.status(201).json(new ApiResponse(201, job, "Job posted successfully"));
});

export const listJobs = asyncHandler(async (req, res) => {
  // Fetch all jobs from the database
  const allJobs = await Job.find({}).populate("companyId", "name");

  // Send the jobs in a standardized API response
  return res.status(200).json(
    new ApiResponse(200, allJobs, "Jobs fetched successfully")
  );
});
