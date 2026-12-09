import express from "express";
import { generationAnalytics } from "../controller/generationAnalytics.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { restrictTo } from "../middleware/role.milddleware.js";

const router = express.Router();

router.use(protect, restrictTo("admin"));

router.get("/", generationAnalytics);

export default router;
