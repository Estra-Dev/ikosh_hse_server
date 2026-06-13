import { Schema, model } from "mongoose";

const correctiveActionSchema = new Schema(
  {
    incident: {
      type: Schema.Types.ObjectId,
      ref: "Incident",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },

    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },

    dueDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "in_progress", "completed", "overdue"],
      default: "pending",
    },
  },
  { timestamps: true },
);

export default model("CorrectiveAction", correctiveActionSchema);
