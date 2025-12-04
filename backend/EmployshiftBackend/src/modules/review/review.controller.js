import { asyncHandler } from "../../core/utils/async-handler.js";
import * as service from "./review.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";

export const create = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const payload = req.body;
  const review = await service.createReview(userId, payload);
  return res.status(201).json(new ApiResponse(201, review, "Review submitted (awaiting approval)"));
});

export const listByCompany = asyncHandler(async (req, res) => {
  const { companyId } = req.params;
  const reviews = await service.getReviewsForCompany(companyId, true);
  return res.status(200).json(new ApiResponse(200, reviews, "Reviews fetched"));
});

// Admin endpoints
export const approve = asyncHandler(async (req, res) => {
  const { reviewId } = req.params;
  const review = await service.approveReview(reviewId);
  return res.status(200).json(new ApiResponse(200, review, "Review approved"));
});

export const remove = asyncHandler(async (req, res) => {
  const { reviewId } = req.params;
  await service.deleteReview(reviewId);
  return res.status(200).json(new ApiResponse(200, {}, "Review deleted"));
});
