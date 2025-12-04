import { Router } from "express";
import { register, login } from "./admin.controller.js";
import { validate } from "../../core/middleware/validate.js";
import { adminRegisterSchema, adminLoginSchema } from "../../shared/validators/admin.validator.js";

const router = Router();

router.post("/register", validate(adminRegisterSchema), register);
router.post("/login", validate(adminLoginSchema), login);

export default router;
