import Product from "../models/product.model.js";

export const getDashboardStats = async () => {
  // Use the same filter as product management.
  const filter = {
    isDeleted: { $ne: true },
  };

  // Calculate the UTC date range for the last 7 days.
  const today = new Date();
  const endDate = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
  );

  const startDate = new Date(endDate);
  startDate.setUTCDate(startDate.getUTCDate() - 6);

  const [
    totalProducts,
    draftProducts,
    approvedProducts,
    rejectedProducts,
    recentProducts,
    activityResults,
  ] = await Promise.all([
    Product.countDocuments(filter),

    Product.countDocuments({
      ...filter,
      status: "draft",
    }),

    Product.countDocuments({
      ...filter,
      status: "approved",
    }),

    Product.countDocuments({
      ...filter,
      status: "rejected",
    }),

    Product.find(filter)
      .select("name category status createdAt")
      .sort({ createdAt: -1 })
      .limit(5)
      .lean(),

    Product.aggregate([
      {
        $match: {
          ...filter,
          createdAt: {
            $gte: startDate,
            $lt: new Date(endDate.getTime() + 24 * 60 * 60 * 1000),
          },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
            },
          },
          count: { $sum: 1 },
        },
      },
    ]),
  ]);

  // Create all seven days, including days with zero products.
  const weeklyActivity = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startDate);
    date.setUTCDate(startDate.getUTCDate() + index);

    const dateKey = date.toISOString().split("T")[0];

    const activity = activityResults.find((item) => item._id === dateKey);

    return {
      date: dateKey,
      day: date.toLocaleDateString("en-US", {
        weekday: "short",
        timeZone: "UTC",
      }),
      count: activity?.count || 0,
    };
  });

  return {
    totalProducts,
    draftProducts,
    approvedProducts,
    rejectedProducts,
    recentProducts,
    weeklyActivity,
  };
};
