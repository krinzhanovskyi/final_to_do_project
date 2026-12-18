import { createTask } from "../models/taskModel.js";
import { loadTasks, saveTasks } from "../models/taskStorage.js";

const tasks = loadTasks();

export function getTasks(req, res) {
  res.status(200).json(tasks);
}

export function getTask(req, res) {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.status(200).json(task);
}

export function addTask(req, res) {
  const { title, description, dueDate } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(422).json({ error: "Title is required" });
  }

  const task = createTask(title, description, dueDate);

  tasks.push(task);
  saveTasks(tasks);

  res.status(201).json(task);
}

export function updateTask(req, res) {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  const { title, description, dueDate } = req.body ?? {};

  if (typeof title !== "string" || !title.trim()) {
    return res.status(422).json({ error: "Title is required" });
  }

  task.title = title;
  task.description = description ?? null;
  task.dueDate = dueDate ?? null;

  saveTasks(tasks);

  res.status(200).json(task);
}

export function deleteTask(req, res) {
  const index = tasks.findIndex((t) => t.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ error: "Task not found" });
  }

  tasks.splice(index, 1);
  saveTasks(tasks);

  res.status(204).end();
}

export function completeTask(req, res) {
  const task = tasks.find((t) => t.id === req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  if (task.completedAt === null) {
    task.completedAt = new Date().toISOString();
  }

  res.status(200).json(task);
}
