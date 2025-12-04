import { asyncHandler } from "../../core/utils/async-handler.js";
import * as companyService from "./company.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

export const createCompany = asyncHandler(async (req, res) => {
  const ownerId = req.user._id;

  // Payload: only necessary fields, owner auto-set
  const payload = {
    name: req.body.name,
    email: req.body.email,
    website: req.body.website,
    description: req.body.description,
    location: req.body.location,
    jobs: req.body.jobs || []
  };

  // Validate required fields
  if (!payload.name || !payload.email) {
    return res
      .status(400)
      .json(new ApiResponse(400, null, "Name and Email are required"));
  }

  const company = await companyService.createCompany(ownerId, payload);

  return res
    .status(201)
    .json(new ApiResponse(201, company, "Company created successfully"));
});

export const joinExistingCompany = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const { companyId } = req.body;

  if (!companyId) {
    return res
      .status(400)
      .json(new ApiResponse(400, null, "companyId is required"));
  }

  const company = await companyService.linkExistingCompanyToUser(userId, companyId);

  return res
    .status(200)
    .json(new ApiResponse(200, company, "User linked to existing company"));
});
