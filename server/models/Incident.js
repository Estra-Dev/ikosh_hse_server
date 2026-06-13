import { Schema, model } from "mongoose";

const incidentSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    incidentType: {
      type: String,
      enum: ["incident", "near_miss", "unsafe_act", "unsafe_condition"],
      required: true,
    },
    severity: {
      type: String,
      enum: ["low", "medium", "high", "critical"],
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["open", "investigating", "resolved", "closed"],
      default: "open",
    },
    reportedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    reportDate: {
      type: Date,
      default: Date.now,
    },
    occurredAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

export default model("Incident", incidentSchema);
