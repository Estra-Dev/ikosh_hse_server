import { getAuth } from "@clerk/express";
import User from "../models/User.js";

export const authorizeRoles = (...allowedRoles) => {
  return async (req, res, next) => {
    try {
      const { userId } = getAuth(req);

      const user = await User.findOne({
        clerkId: userId,
      });

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({ message: "Access denied" });
      }

      req.user = user;

      next();
    } catch (error) {
      console.log(error);

      res.status(500).json({ message: "Server error" });
    }
  };
};
