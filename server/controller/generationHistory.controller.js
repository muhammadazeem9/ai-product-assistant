import { getGenerationHistory } from "../services/generationHistory.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const generationHistory = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, search } = req.query;

  const result = await getGenerationHistory({
    page: Number(page),
    limit: Number(limit),
    status,
    search,
  });

  return res.status(200).json({
    success: true,
    message: "Generation history retrieved successfully",
    data: result,
  });
});
