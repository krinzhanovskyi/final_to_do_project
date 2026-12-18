import { randomUUID } from "node:crypto";

export function createTask(title, description, dueDate) {
  return {
    id: randomUUID(),
    title: title,
    description: description ?? null,
    createdAt: new Date().toISOString(),
    dueDate: dueDate ?? null,
    completedAt: null,
  };
}
