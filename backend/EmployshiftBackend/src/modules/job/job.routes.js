import { Router } from "express";
import { createJob, listJobs } from "./job.controller.js";
import { validate } from "../../core/middleware/validate.js";
import { jobSchema } from "../../shared/validators/job.validator.js";
import { isLoggedIn } from "../../core/middleware/isLoggedIn.js";

const router = Router();

router.post("/create", isLoggedIn,  createJob);
router.get("/", listJobs); // accepting query filters
// simpler: router.get("/", listJobs);

export default router;
