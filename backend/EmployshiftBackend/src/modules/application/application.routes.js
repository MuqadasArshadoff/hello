import { Router } from "express";
import { applyJob, getApplicants, updateStatus } from "./application.controller.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";
import { validate } from "../../core/middleware/validate.js";
import { applySchema } from "../../shared/validators/application.validator.js";

const router = Router();

router.post("/apply", isLoggedIn, validate(applySchema), applyJob);
router.get("/job/:jobId/applicants", isLoggedIn, getApplicants);
router.patch("/:applicationId/status", isLoggedIn, updateStatus);

export default router;
