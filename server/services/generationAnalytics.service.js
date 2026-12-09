import GenerationHistory from "../models/generationHistory.model.js";

export const getGenerationAnalytics = async () => {
  // Calculate the last 7 days, including today (UTC).
  const endDate = new Date();
  endDate.setUTCHours(23, 59, 59, 999);

  const startDate = new Date();
  startDate.setUTCHours(0, 0, 0, 0);
  startDate.setUTCDate(startDate.getUTCDate() - 6);

  const [overallStats, dailyStats, categoryStats] = await Promise.all([
    // Overall generation statistics
    GenerationHistory.aggregate([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },

          successful: {
            $sum: {
              $cond: [{ $eq: ["$status", "success"] }, 1, 0],
            },
          },

          failed: {
            $sum: {
              $cond: [{ $eq: ["$status", "failed"] }, 1, 0],
            },
          },

          pending: {
            $sum: {
              $cond: [{ $eq: ["$status", "pending"] }, 1, 0],
            },
          },

          averageDuration: {
            $avg: {
              $cond: [
                { $in: ["$status", ["success", "failed"]] },
                "$duration",
                null,
              ],
            },
          },
        },
      },
    ]),

    // Daily generation trends
    GenerationHistory.aggregate([
      {
        $match: {
          createdAt: {
            $gte: startDate,
            $lte: endDate,
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
              timezone: "UTC",
            },
          },
          total: { $sum: 1 },
          successful: {
            $sum: {
              $cond: [{ $eq: ["$status", "success"] }, 1, 0],
            },
          },
          failed: {
            $sum: {
              $cond: [{ $eq: ["$status", "failed"] }, 1, 0],
            },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]),

    // Top 5 product categories
    GenerationHistory.aggregate([
      {
        $group: {
          _id: "$category",
          total: { $sum: 1 },
        },
      },
      { $sort: { total: -1 } },
      { $limit: 5 },
      {
        $project: {
          _id: 0,
          category: "$_id",
          total: 1,
        },
      },
    ]),
  ]);

  const stats = overallStats[0] || {
    total: 0,
    successful: 0,
    failed: 0,
    pending: 0,
    averageDuration: 0,
  };

  const successRate = stats.total
    ? Number(((stats.successful / stats.total) * 100).toFixed(2))
    : 0;

  const failureRate = stats.total
    ? Number(((stats.failed / stats.total) * 100).toFixed(2))
    : 0;

  // Fill missing dates with zero values.
  const dailyMap = new Map(dailyStats.map((item) => [item._id, item]));

  const dailyTrends = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setUTCDate(date.getUTCDate() + i);

    const dateKey = date.toISOString().slice(0, 10);
    const existing = dailyMap.get(dateKey);

    dailyTrends.push({
      date: dateKey,
      total: existing?.total || 0,
      successful: existing?.successful || 0,
      failed: existing?.failed || 0,
    });
  }

  return {
    overview: {
      total: stats.total,
      successful: stats.successful,
      failed: stats.failed,
      pending: stats.pending,
      successRate,
      failureRate,
      averageDuration: Math.round(stats.averageDuration || 0),
    },
    dailyTrends,
    topCategories: categoryStats,
  };
};
