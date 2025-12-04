import Admin from "../../models/admin.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { ApiError } from "../../core/utils/api-error.js";

export const adminRegister = async (data) => {
  const { adminName, adminEmail, adminPassword } = data;

  const exists = await Admin.findOne({ adminEmail });
  if (exists) throw new ApiError(400, "Admin already exists");

  const hashed = await bcrypt.hash(adminPassword, 10);

  const admin = await Admin.create({
    adminName,
    adminEmail,
    adminPassword: hashed,
  });

  return admin;
};

export const adminLogin = async (adminEmail, adminPassword) => {
  const admin = await Admin.findOne({ adminEmail });
  if (!admin) throw new ApiError(404, "Admin not found");

  const match = await bcrypt.compare(adminPassword, admin.adminPassword);
  if (!match) throw new ApiError(401, "Invalid credentials");

  const token = jwt.sign(
  { id: admin._id, role: admin.role },
  process.env.ACCESS_TOKEN_SECRET,   // <-- JWT_SECRET ko replace karo
  { expiresIn: process.env.ACCESS_TOKEN_EXPIRY || "7d" }
);


  return { admin, token };
};
