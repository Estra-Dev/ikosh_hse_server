import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRouters from "./routes/user.route.js";
import adminRouter from "./routes/admin.route.js";
import KpiRouter from "./routes/kpi.routes.js";
import objectiveRouter from "./routes/objective.route.js";
import targetRouter from "./routes/target.route.js";
import metricRouter from "./routes/metric.route.js";
import incidentRouter from "./routes/incident.route.js";
import correctiveActionRouter from "./routes/correctiveAction.route.js";
import { clerkMiddleware } from "@clerk/express";

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// clerk middleware
app.use(clerkMiddleware());

app.use("/api/users", userRouters);
app.use("/api/admin", adminRouter);
app.use("/api/kpis", KpiRouter);
app.use("/api/objectives", objectiveRouter);
app.use("/api/targets", targetRouter);
app.use("/api/metrics", metricRouter);
app.use("/api/incidents", incidentRouter);
app.use("/api/corrective-actions", correctiveActionRouter);
app.get("/", (req, res) => {
  res.json({ message: "IKOSH HSE PROJECT" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  // console.log(process.env.MONGODB_URI);
});
