import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import {
  createCorrectiveAction,
  getCorrectiveActions,
} from "../controllers/correctiveAction.controller.js";

const router = express.Router();

router.post("/", requireAuth, createCorrectiveAction);
router.get("/", requireAuth, getCorrectiveActions);

export default router;
