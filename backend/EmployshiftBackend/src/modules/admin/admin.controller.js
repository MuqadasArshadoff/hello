import { asyncHandler } from "../../core/utils/async-handler.js";
import * as service from "./admin.service.js";
import { ApiResponse } from "../../core/utils/api-response.js";
import { adminVerificationMailBody } from "../../shared/constants/mail.constant.js";
import { mailTransporter } from "../../shared/helpers/mail.helper.js";

export const register = asyncHandler(async (req, res) => {
  // 1️⃣ Register admin
  const admin = await service.adminRegister(req.body);

  // 2️⃣ Send Welcome Email
  try {
    const html = adminVerificationMailBody(
      admin.adminName,
      `${process.env.CLIENT_URL}/admin/login`
    );

    await mailTransporter.sendMail({
      from: process.env.MAIL_FROM, // e.g., "EmployShift <no-reply@employshift.com>"
      to: admin.adminEmail,
      subject: "Welcome to EmployShift Admin Panel",
      html,
    });
  } catch (error) {
    console.error("Admin registration email error:", error.message);
    // Optional: do not block registration if email fails
  }

  // 3️⃣ Return response
  return res.status(201).json(new ApiResponse(201, admin, "Admin registered and email sent"));
});

export const login = asyncHandler(async (req, res) => {
  const { adminEmail, adminPassword } = req.body;
  const data = await service.adminLogin(adminEmail, adminPassword);
  return res.status(200).json(new ApiResponse(200, data, "Admin login successful"));
});
