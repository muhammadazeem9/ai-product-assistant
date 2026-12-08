import mongoose from "mongoose";

const generationHistorySchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
    },

    features: {
      type: [String],
      default: [],
    },

    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending",
      required: true,
    },

    errorMessage: {
      type: String,
      default: null,
    },

    duration: {
      type: Number,
      default: 0,
      min: 0,
    },

    model: {
      type: String,
      default: "unknown",
    },

    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Optimize history queries by date and status.
generationHistorySchema.index({ createdAt: -1 });
generationHistorySchema.index({ status: 1, createdAt: -1 });

const GenerationHistory = mongoose.model(
  "GenerationHistory",
  generationHistorySchema,
);

export default GenerationHistory;
