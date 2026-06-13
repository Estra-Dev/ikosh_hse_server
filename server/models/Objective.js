import { Schema, model } from "mongoose";

const objectiveSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },

    department: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["not_started", "in_progress", "completed"],
      default: "not_started",
    },

    targets: {
      type: [Schema.Types.ObjectId],
      ref: "Target",
    },

    startDate: Date,
    endDate: Date,

    createBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  },
);

export default model("Objective", objectiveSchema);
