// src/core/middleware/auth.js
import { ApiError } from "../utils/api-error.js";
import { asyncHandler } from "../utils/async-handler.js";
import jwt from "jsonwebtoken";

// isLoggedIn middleware
const isLoggedIn = asyncHandler(async (req, res, next) => {
  // Check token from cookies
  const accessToken = req.cookies.userAccessToken;

  if (!accessToken) {
    throw new ApiError(401, "Unauthorized — no access token found");
  }

  try {
    const decodedAccessToken = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
    req.user = decodedAccessToken; // attach decoded token
    next();
  } catch (error) {
    console.error("Token verification failed:", error.message);
    throw new ApiError(401, "Invalid or expired token");
  }
});

// isAdmin middleware
const isAdmin = (req, res, next) => {
  if (!req.user || req.user.userRole !== "admin") {
    return next(new ApiError(403, "Admin access required"));
  }
  next();
};

// ✅ Named exports
export { isLoggedIn, isAdmin };
