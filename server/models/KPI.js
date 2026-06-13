import { Schema, model } from "mongoose";

const kpiSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
      enum: ["safety", "environment", "training", "compliance"],
    },

    target: {
      type: Number,
      required: true,
    },

    actual: {
      type: Number,
      default: 0,
    },

    unit: {
      type: String,
      default: "%",
    },

    description: String,

    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },

    year: {
      type: Number,
      required: true,
      min: 2000,
      max: 2100,
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    weight: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  },
);

export default model("KPI", kpiSchema);
