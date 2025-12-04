import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true, unique: true, trim: true },
    userEmail: { type: String, required: true, unique: true, trim: true, lowercase: true },
    userPassword: { type: String, required: true },
    userIsVerified: { type: Boolean, default: false },
    userPasswordResetToken: { type: String, default: null },
    userPasswordExpirationDate: { type: Date, default: null },
    userVerificationToken: { type: String, default: null },
    userVerificationTokenExpiry: { type: Date, default: null },
    userRefreshToken: { type: String, default: null },
    userRole: { type: String, enum: ["job-applier", "company-owner", "admin"], default: "job-applier" },
    isActive: { type: Boolean, default: true },
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company", default: null },
  },
  { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", function (next) {
  if (this.isModified("userPassword")) {
    this.userPassword = bcrypt.hashSync(this.userPassword, 10);
  }
  next();
});

// Compare password
userSchema.methods.isPasswordCorrect = async function (password) {
  return await bcrypt.compare(password, this.userPassword);
};

// Generate JWT access token
userSchema.methods.generateAccessToken = function () {
  return jwt.sign(
    {
      _id: this._id,
      userEmail: this.userEmail,
      userName: this.userName,
      userRole: this.userRole,
    },
    process.env.ACCESS_TOKEN_SECRET,
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRY }
  );
};

// Generate JWT refresh token
userSchema.methods.generateRefreshToken = function () {
  return jwt.sign({ _id: this._id }, process.env.REFRESH_TOKEN_SECRET, {
    expiresIn: process.env.REFRESH_TOKEN_EXPIRY,
  });
};

// Generate temporary token (for email verification or password reset)
userSchema.methods.generateTemporaryToken = function () {
  const unHashedToken = crypto.randomBytes(20).toString("hex");
  const hashedToken = crypto.createHash("sha256").update(unHashedToken).digest("hex");
  const tokenExpiry = Date.now() + 30 * 60 * 1000; // 30 minutes
  return { unHashedToken, hashedToken, tokenExpiry };
};

// ✅ Fix OverwriteModelError
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
