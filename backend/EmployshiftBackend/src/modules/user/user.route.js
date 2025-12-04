import { Router } from "express";
import {
  registerUser,
  logInUser,
  logoutUser,
  forgotPasswordMail,
  resetPassword,
  verifyUserMail,
} from "./user.controller.js";
import { validate } from "../../core/middleware/validate.js";
import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from "../../shared/validators/user.validator.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";

const router = Router();

router.post("/register", validate(registerSchema), registerUser);
router.get("/verify/:token", verifyUserMail);
router.post("/login", validate(loginSchema), logInUser);
router.post("/logout", isLoggedIn, logoutUser);
router.post("/forgot-password", validate(forgotPasswordSchema), forgotPasswordMail);
router.post("/reset-password/:token", validate(resetPasswordSchema), resetPassword);

export default router;
