import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { CreateTaskSchema, UpdateTaskSchema } from "@/shared/types";

const app = new Hono<{ Bindings: Env }>();

// Get all tasks
app.get("/api/tasks", async (c) => {
  const db = c.env.DB;
  const result = await db.prepare("SELECT * FROM tasks ORDER BY created_at DESC").all();
  return c.json(result.results);
});

// Create a task
app.post("/api/tasks", zValidator("json", CreateTaskSchema), async (c) => {
  const db = c.env.DB;
  const data = c.req.valid("json");
  
  const result = await db
    .prepare(
      `INSERT INTO tasks (title, description, priority, due_date, is_completed, created_at, updated_at)
       VALUES (?, ?, ?, ?, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)`
    )
    .bind(data.title, data.description || null, data.priority || null, data.due_date || null)
    .run();

  if (!result.success) {
    return c.json({ error: "Failed to create task" }, 500);
  }

  const task = await db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .bind(result.meta.last_row_id)
    .first();

  return c.json(task, 201);
});

// Update a task
app.patch("/api/tasks/:id", zValidator("json", UpdateTaskSchema), async (c) => {
  const db = c.env.DB;
  const id = c.req.param("id");
  const data = c.req.valid("json");

  const updates: string[] = [];
  const values: any[] = [];

  if (data.title !== undefined) {
    updates.push("title = ?");
    values.push(data.title);
  }
  if (data.description !== undefined) {
    updates.push("description = ?");
    values.push(data.description || null);
  }
  if (data.priority !== undefined) {
    updates.push("priority = ?");
    values.push(data.priority || null);
  }
  if (data.due_date !== undefined) {
    updates.push("due_date = ?");
    values.push(data.due_date || null);
  }
  if (data.is_completed !== undefined) {
    updates.push("is_completed = ?");
    values.push(data.is_completed ? 1 : 0);
  }

  if (updates.length === 0) {
    return c.json({ error: "No fields to update" }, 400);
  }

  updates.push("updated_at = CURRENT_TIMESTAMP");
  values.push(id);

  const result = await db
    .prepare(`UPDATE tasks SET ${updates.join(", ")} WHERE id = ?`)
    .bind(...values)
    .run();

  if (!result.success) {
    return c.json({ error: "Failed to update task" }, 500);
  }

  const task = await db.prepare("SELECT * FROM tasks WHERE id = ?").bind(id).first();

  if (!task) {
    return c.json({ error: "Task not found" }, 404);
  }

  return c.json(task);
});

// Delete a task
app.delete("/api/tasks/:id", async (c) => {
  const db = c.env.DB;
  const id = c.req.param("id");

  const result = await db.prepare("DELETE FROM tasks WHERE id = ?").bind(id).run();

  if (!result.success) {
    return c.json({ error: "Failed to delete task" }, 500);
  }

  return c.json({ success: true });
});

export default app;
