import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import {
  createObjective,
  getObjectives,
} from "../controllers/objective.controller.js";

const router = express.Router();

router.post("/", requireAuth, createObjective);
router.get("/", requireAuth, getObjectives);

export default router;
