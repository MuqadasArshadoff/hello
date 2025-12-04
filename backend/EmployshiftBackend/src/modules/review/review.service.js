import Review from "../../models/review.model.js";
import Company from "../../models/company.model.js";
import { ApiError } from "../../core/utils/api-error.js";

export const createReview = async (userId, payload) => {
  const company = await Company.findById(payload.companyId);
  if (!company) throw new ApiError(404, "Company not found");
  const review = await Review.create({ reviewerId: userId, ...payload });
  return review;
};

export const getReviewsForCompany = async (companyId, onlyApproved = true) => {
  const query = { companyId };
  if (onlyApproved) query.isApproved = true;
  const reviews = await Review.find(query).populate("reviewerId", "userName");
  return reviews;
};

export const approveReview = async (reviewId) => {
  const review = await Review.findByIdAndUpdate(reviewId, { isApproved: true }, { new: true });
  if (!review) throw new ApiError(404, "Review not found");
  return review;
};

export const deleteReview = async (reviewId) => {
  const removed = await Review.findByIdAndDelete(reviewId);
  if (!removed) throw new ApiError(404, "Review not found");
  return true;
};
