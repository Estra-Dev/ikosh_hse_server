import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { createTarget, getTargets } from "../controllers/target.controller.js";

const router = express.Router();

router.post("/", requireAuth, createTarget);
router.get("/", requireAuth, getTargets);

export default router;
