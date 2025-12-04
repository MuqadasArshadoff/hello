import { Router } from "express";
import { create, listByCompany, approve, remove } from "./review.controller.js";
import { isLoggedIn, isAdmin } from "../../core/middleware/auth.js";
import { validate } from "../../core/middleware/validate.js";
import { createReviewSchema } from "../../shared/validators/review.validator.js";

const router = Router();

router.post("/create", isLoggedIn, validate(createReviewSchema), create);
router.get("/company/:companyId", listByCompany);

// admin
router.post("/approve/:reviewId", isLoggedIn, isAdmin, approve);
router.delete("/:reviewId", isLoggedIn, isAdmin, remove);

export default router;
