import { getDashboardStats } from "../services/dashboard.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const dashboardStats = asyncHandler(async (req, res) => {
  const stats = await getDashboardStats();

  return res.status(200).json({
    success: true,
    message: "Dashboard statistics retrieved successfully",
    data: stats,
  });
});
