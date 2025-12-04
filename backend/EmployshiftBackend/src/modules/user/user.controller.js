import { asyncHandler } from "../../core/utils/async-handler.js";
import * as userService from "./user.service.js";
import { mailTransporter } from "../../shared/helpers/mail.helper.js";
import { userVerificationMailBody, userForgotPasswordMailBody } from "../../shared/constants/mail.constant.js";
import { ApiResponse } from "../../core/utils/api-response.js";
import crypto from "crypto";
import { ApiError } from "../../core/utils/api-error.js";

/**
 * Register a new user
 */
export const registerUser = asyncHandler(async (req, res) => {
  const { userName, userEmail, userPassword, userRole } = req.body;

  const user = await userService.createUser({
    userName,
    userEmail,
    userPassword,
    userRole,
  });

  // Generate verification token
  const { unHashedToken, hashedToken, tokenExpiry } = user.generateTemporaryToken();
  user.userVerificationToken = hashedToken;
  user.userVerificationTokenExpiry = tokenExpiry;
  await user.save();

  // Send verification email
  const verifyLink = `${process.env.BASE_URL}/api/v1/users/verify/${unHashedToken}`;

  await mailTransporter.sendMail({
    from: process.env.MAILTRAP_SENDEREMAIL,
    to: userEmail,
    subject: "Verify your email",
    html: userVerificationMailBody(userName, verifyLink),
  });

  return res.status(201).json(
    new ApiResponse(
      201,
      {
        userName: user.userName,
        userEmail: user.userEmail,
        userRole: user.userRole,
      },
      "User registered successfully. Verify your email."
    )
  );
});

/**
 * Verify user email
 */
export const verifyUserMail = asyncHandler(async (req, res) => {
  const { token } = req.params;
  if (!token) throw new ApiError(400, "Token missing");

  const hashed = crypto.createHash("sha256").update(token).digest("hex");

  // FIXED: updated service function name
  const user = await userService.getUserByVerificationToken(hashed);

  if (!user) throw new ApiError(400, "Invalid or expired verification token");

  user.userIsVerified = true;
  user.userVerificationToken = null;
  user.userVerificationTokenExpiry = null;
  await user.save();

  return res.status(200).json(new ApiResponse(200, {}, "Email verified successfully"));
});

/**
 * Login user
 */
export const logInUser = asyncHandler(async (req, res) => {
  const { userEmail, userPassword } = req.body;

  const { user, accessToken, refreshToken } = await userService.loginUser({
    userEmail,
    userPassword,
  });

  // Set cookies
  res.cookie("userAccessToken", accessToken, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "lax",
    maxAge: 1000 * 60 * 15,
  });

  res.cookie("userRefreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.COOKIE_SECURE === "true",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 24 * 7,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      {
        user: {
          userName: user.userName,
          userEmail: user.userEmail,
          userRole: user.userRole,
        },
        tokens: { accessToken, refreshToken },
      },
      "User logged in successfully"
    )
  );
});

/**
 * Logout user
 */
export const logoutUser = asyncHandler(async (req, res) => {
  await userService.invalidateRefreshToken(req.user._id);

  res.clearCookie("userAccessToken");
  res.clearCookie("userRefreshToken");

  return res.status(200).json(new ApiResponse(200, {}, "User logged out successfully"));
});

/**
 * Forgot password
 */
export const forgotPasswordMail = asyncHandler(async (req, res) => {
  const { userEmail } = req.body;

  // FIXED: updated function name
  const user = await userService.getUserByEmail(userEmail);

  if (!user) throw new ApiError(400, "User not found");

  const { unHashedToken, hashedToken, tokenExpiry } = user.generateTemporaryToken();
  user.userPasswordResetToken = hashedToken;
  user.userPasswordExpirationDate = tokenExpiry;
  await user.save();

  const resetLink = `${process.env.BASE_URL}/api/v1/users/reset-password/${unHashedToken}`;

  await mailTransporter.sendMail({
    from: process.env.MAILTRAP_SENDEREMAIL,
    to: userEmail,
    subject: "Reset your password",
    html: userForgotPasswordMailBody(user.userName, resetLink),
  });

  return res.status(200).json(
    new ApiResponse(200, { resetLink }, "Password reset link sent successfully")
  );
});

/**
 * Reset password
 */
export const resetPassword = asyncHandler(async (req, res) => {
  const { token } = req.params;
  const { userPassword } = req.body;

  const hashed = crypto.createHash("sha256").update(token).digest("hex");

  const user = await userService.getUserByResetToken(hashed);
  if (!user) throw new ApiError(400, "Invalid or expired password reset token");

  user.userPassword = userPassword;
  user.userPasswordResetToken = null;
  user.userPasswordExpirationDate = null;

  await user.save();

  return res.status(200).json(new ApiResponse(200, {}, "Password reset successfully"));
});
