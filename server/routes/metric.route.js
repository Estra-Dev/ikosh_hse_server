import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { getDashboardMetrics } from "../controllers/metric.controller.js";

const router = express.Router();

router.get("/dashboard", requireAuth, getDashboardMetrics);

export default router;
