export const applyForJob = async (userId, jobId) => {
  const job = await Job.findById(jobId);
  if (!job) throw new ApiError(404, "Job not found");

  const exists = await Application.findOne({ job: jobId, user: userId });
  if (exists) throw new ApiError(400, "Already applied");

  const application = await Application.create({ job: jobId, user: userId });
  job.applicantsCount = (job.applicantsCount || 0) + 1;
  await job.save();
  return application;
};

export const getApplicantsForJob = async (jobId, ownerId) => {
  const job = await Job.findById(jobId).populate("companyId");
  if (!job) throw new ApiError(404, "Job not found");
  if (job.companyId.owner.toString() !== ownerId.toString()) throw new ApiError(403, "Not authorized");

  const apps = await Application.find({ job: jobId }).populate("user", "userName userEmail");
  return apps;
};

export const updateApplicationStatus = async (applicationId, status, requesterId) => {
  const app = await Application.findById(applicationId).populate("job");
  if (!app) throw new ApiError(404, "Application not found");

  const job = await Job.findById(app.job._id).populate("companyId");
  if (job.companyId.owner.toString() !== requesterId.toString()) throw new ApiError(403, "Not authorized");

  app.status = status;
  await app.save();
  return app;
};
