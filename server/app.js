import express from "express";
import productRoutes from "./routes/product.route.js";
import authRoutes from "./routes/auth.route.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import { notFound } from "./middleware/notfound.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";
import generationHistoryRoutes from "./routes/generationHistory.route.js";
import generationAnalyticsRoutes from "./routes/generationAnalytics.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";
const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Server is healthy",
  });
});

app.use("/api/auth", authRoutes);

app.use("/api/products", productRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/generation-history", generationHistoryRoutes);

app.use("/api/generation-analytics", generationAnalyticsRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
