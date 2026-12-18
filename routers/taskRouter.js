import express from "express";
import { getTasks, getTask, addTask } from "../controllers/taskController.js";

const router = express.Router();

router.get("/", getTasks);
router.get("/:id", getTask);
router.post("/", addTask);

export default router;
