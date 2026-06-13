import express from "express";
import { requireAuth } from "../middlewares/authMiddleware.js";
import { syncUser } from "../controllers/user.controller.js";

const router = express.Router();

router.post("/sync", requireAuth, syncUser);

export default router;
