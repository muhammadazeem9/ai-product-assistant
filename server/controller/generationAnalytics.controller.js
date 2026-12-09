import { getGenerationAnalytics } from "../services/generationAnalytics.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const generationAnalytics = asyncHandler(async (req, res) => {
  const analytics = await getGenerationAnalytics();

  return res.status(200).json({
    success: true,
    message: "Generation analytics retrieved successfully",
    data: analytics,
  });
});
