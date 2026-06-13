import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { createKPI, getKpis } from "../controllers/kpi.controller.js";

const router = express.Router();

router.post("/", requireAuth, createKPI);
router.get("/", requireAuth, getKpis);

export default router;
