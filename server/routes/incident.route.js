import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import {
  createIncident,
  getIncidents,
  getIncidentsMetrics,
  updateIncidentStatus,
} from "../controllers/incident.controler.js";

const router = express.Router();

router.post("/", requireAuth, createIncident);
router.get("/", requireAuth, getIncidents);
router.get("/metrics", requireAuth, getIncidentsMetrics);
router.patch("/:id/status", requireAuth, updateIncidentStatus);

export default router;
