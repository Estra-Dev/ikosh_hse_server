import { Schema, model } from "mongoose";

const userSchema = new Schema(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    firstName: {
      type: String,
      // required: true,
    },

    lastName: {
      type: String,
      // required: true,
    },

    imageUrl: String,

    role: {
      type: String,
      enum: ["admin", "manager", "supervisor", "staff"],
      default: "staff",
    },
  },
  { timestamps: true },
);

const User = model("User", userSchema);

export default User;
