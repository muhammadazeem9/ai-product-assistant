import express from "express";
import { dashboardStats } from "../controller/dashboard.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { restrictTo } from "../middleware/role.milddleware.js";

const router = express.Router();

// Only authenticated admins can access dashboard statistics
router.use(protect, restrictTo("admin"));

router.get("/stats", dashboardStats);

export default router;
