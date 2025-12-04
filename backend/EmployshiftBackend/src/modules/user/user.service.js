import User from "../../models/user.model.js";
import { ApiError } from "../../core/utils/api-error.js";

/**
 * Create a new user
 */
export const createUser = async ({ userName, userEmail, userPassword, userRole }) => {
  const existingUser = await User.findOne({ userEmail });
  if (existingUser) throw new ApiError(400, "Email already exists");

  const newUser = new User({
    userName,
    userEmail,
    userPassword,
    userRole,
  });

  await newUser.save();
  return newUser;
};

/**
 * Find user by verification token
 */
export const getUserByVerificationToken = async (hashedToken) => {
  return User.findOne({
    userVerificationToken: hashedToken,
    userVerificationTokenExpiry: { $gt: Date.now() },
  });
};

/**
 * Login user
 */
export const loginUser = async ({ userEmail, userPassword }) => {
  const user = await User.findOne({ userEmail });
  if (!user) throw new ApiError(400, "User not found");

  const isCorrect = await user.isPasswordCorrect(userPassword);
  if (!isCorrect) throw new ApiError(400, "Invalid password");

  if (!user.userIsVerified) throw new ApiError(400, "Please verify your email first");

  const accessToken = user.generateAccessToken();
  const refreshToken = user.generateRefreshToken();

  user.userRefreshToken = refreshToken;
  await user.save();

  return { user, accessToken, refreshToken };
};

/**
 * Logout / invalidate refresh token
 */
export const invalidateRefreshToken = async (userId) => {
  const user = await User.findById(userId);
  if (!user) throw new ApiError(404, "User not found");

  user.userRefreshToken = null;
  await user.save();

  return true;
};

/**
 * Get user by refresh token
 */
export const getUserByRefreshToken = async (token) => {
  return User.findOne({ userRefreshToken: token });
};

/**
 * Get user by email
 */
export const getUserByEmail = async (email) => {
  return User.findOne({ userEmail: email });
};

/**
 * Get user by password reset token
 */
export const getUserByResetToken = async (hashedToken) => {
  return User.findOne({
    userPasswordResetToken: hashedToken,
    userPasswordExpirationDate: { $gt: Date.now() },
  });
};
