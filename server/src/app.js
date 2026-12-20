import express from "express";
import cors from "cors";
import TaskRoutes from "./routes/task.route.js";
import { errorHandeler } from "./middleware/errorHandeler.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "App is running" });
});

app.use("/api/tasks", TaskRoutes);
app.use(errorHandeler);

export default app;
