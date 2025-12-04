import Job from "../../models/job.model.js";
import Company from "../../models/Company.model.js";
import { ApiError } from "../../core/utils/api-error.js";

export const createJob = async (companyId, payload) => {
  const company = await Company.findById(companyId);
  if (!company) throw new ApiError(404, "Company not found");

  const job = await Job.create({ ...payload, companyId });

 

  company.jobs.push(job._id); // push ObjectId
  await company.save();
 console.log("Yahan pr error h ",job)
  return job;
};

export const listJobs = async (filters = {}) => {
  const query = {};
  if (filters.jobMode) query.jobMode = filters.jobMode;
  if (filters.salaryType) query.salaryType = filters.salaryType;
  if (filters.location) query.location = { $regex: filters.location, $options: "i" };
  if (filters.minSalary || filters.maxSalary) {
    query.salaryAmount = {};
    if (filters.minSalary) query.salaryAmount.$gte = Number(filters.minSalary);
    if (filters.maxSalary) query.salaryAmount.$lte = Number(filters.maxSalary);
  }
  if (filters.skills) query.skillsRequired = { $in: filters.skills.split(",").map(s => s.trim()) };
  const jobs = await Job.find(query).populate("companyId", "name");
  return jobs;
};
