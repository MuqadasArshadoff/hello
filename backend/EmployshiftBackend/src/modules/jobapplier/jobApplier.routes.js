import { Router } from "express";
import { createProfile, updateProfile, getMyProfile } from "./jobApplier.controller.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import { uploadResume } from "../../core/utils/uploads/resume.js";
import { validate } from "../../core/middleware/validate.js";
import { jobApplierSchema } from "../../shared/validators/jobApplier.validator.js";

const router = Router();

router.post(
  "/create",
  isLoggedIn,
  uploadResume.single("resume"),
  validate(jobApplierSchema),
  createProfile
);

router.put(
  "/update",
  isLoggedIn,
  uploadResume.single("resume"),
  validate(jobApplierSchema.partial ? jobApplierSchema.partial() : jobApplierSchema),
  updateProfile
);

router.get("/me", isLoggedIn, getMyProfile);

export default router;
