import { Router } from "express";
import { create, remove, list } from "./bookmark.controller.js";
import { isLoggedIn } from "../../core/middleware/auth.js"; // ✅ correct relative path
import { validate } from "../../core/middleware/validate.js"; // make sure validate exists
import { bookmarkSchema } from "../../shared/validators/bookmark.validator.js"; // make sure path exists

const router = Router();

// Routes
router.post("/create", isLoggedIn, validate(bookmarkSchema), create);
router.post("/remove", isLoggedIn, validate(bookmarkSchema), remove);
router.get("/me", isLoggedIn, list);

export default router;
