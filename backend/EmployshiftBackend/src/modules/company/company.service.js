import Company from "../../models/Company.model.js";
import User from "../../models/user.model.js";
import { ApiError } from "../../core/utils/api-error.js";

// ============================
// CREATE NEW COMPANY
// ============================
export const createCompany = async (ownerId, payload) => {
  const { name, email, website, description, location, jobs } = payload;

  // Check if company with same name exists
  const existing = await Company.findOne({ name: new RegExp(`^${name}$`, "i") });
  if (existing) throw new ApiError(400, "Company already exists");

  // Check if user already belongs to a company
  const user = await User.findById(ownerId);
  if (user.company) {
    throw new ApiError(400, "User already belongs to a company");
  }

  // Create company with owner
  const company = await Company.create({
    name,
    email,
    website,
    description,
    location,
    jobs: jobs || [],
    owner: ownerId,
  });

  // Link user to company and assign role
  user.company = company._id;
  user.userRole = "company-owner";
  await user.save();

  return company;
};

// ============================
// LINK USER TO EXISTING COMPANY
// ============================
export const linkExistingCompanyToUser = async (userId, companyId) => {
  const company = await Company.findById(companyId);
  if (!company) throw new ApiError(404, "Company not found");

  const user = await User.findById(userId);
  if (user.company) {
    throw new ApiError(400, "User already belongs to a company");
  }

  // Assign ownership only if company has no owner
  if (!company.owner) {
    company.owner = userId;
    await company.save();
  }

  // Link user to company and assign role
  user.company = company._id;
  user.userRole = "company-owner";
  await user.save();

  return company;
};
