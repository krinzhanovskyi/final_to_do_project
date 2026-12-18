import { readFileSync, writeFileSync } from "node:fs";

const filePath = new URL("../data/tasks.json", import.meta.url);

export function loadTasks() {
  const data = readFileSync(filePath, "utf8");

  return JSON.parse(data);
}

export function saveTasks(tasks) {
  writeFileSync(filePath, JSON.stringify(tasks, null, 2), "utf8");
}
