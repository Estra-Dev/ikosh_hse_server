import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/roleMiddleware.js";

const router = express.Router();

router.get("/dashboard", requireAuth, authorizeRoles("admin"), (req, res) => {
  res.json({ message: "Welcome admin" });
});

export default router;
