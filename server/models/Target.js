import { Schema, model } from "mongoose";

const targetSchema = new Schema(
  {
    objective: {
      type: Schema.Types.ObjectId,
      ref: "Objective",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    targetValue: {
      type: Number,
      required: true,
    },

    actualValue: {
      type: Number,
      default: 0,
    },

    unit: {
      type: String,
      default: "%",
    },

    dueDate: Date,

    status: {
      type: String,
      enum: ["on_track", "at_risk", "off_track", "completed"],
      default: "on_track",
    },
  },
  {
    timestamps: true,
  },
);

export default model("Target", targetSchema);
