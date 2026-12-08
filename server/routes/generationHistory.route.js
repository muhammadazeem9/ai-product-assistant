import express from "express";
import { generationHistory } from "../controller/generationHistory.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { restrictTo } from "../middleware/role.milddleware.js";

const router = express.Router();

// Only authenticated admins can access generation history.
router.use(protect, restrictTo("admin"));

router.get("/", generationHistory);

export default router;
