import GenerationHistory from "../models/generationHistory.model.js";

export const getGenerationHistory = async ({
  page = 1,
  limit = 10,
  status,
  search,
}) => {
  const filter = {};

  // Filter by generation status.
  if (status) {
    filter.status = status;
  }

  // Search by product name or category.
  if (search) {
    const escapedSearch = search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

    const searchRegex = {
      $regex: escapedSearch,
      $options: "i",
    };

    filter.$or = [{ productName: searchRegex }, { category: searchRegex }];
  }

  const skip = (page - 1) * limit;

  const [history, totalRecords] = await Promise.all([
    GenerationHistory.find(filter)
      .populate("product", "name status")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    GenerationHistory.countDocuments(filter),
  ]);

  return {
    history,
    pagination: {
      currentPage: page,
      limit,
      totalRecords,
      totalPages: Math.ceil(totalRecords / limit),
      hasNextPage: page * limit < totalRecords,
      hasPreviousPage: page > 1,
    },
  };
};
