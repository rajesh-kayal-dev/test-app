import express from "express";

import {
  createTask,
  deleteTask,
  getTaskByID,
  getTasks,
  updateTask,
} from "../controller/task.controller.js";

const router = express.Router();

router.post("/", createTask);
router.get("/", getTasks);
router.get("/{:id}", getTaskByID);
router.put("/{:id}", updateTask);
router.delete("/{:id}", deleteTask);

export default router;
