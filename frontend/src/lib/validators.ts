import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  username: z.string().min(3),
  password: z.string().min(8),
});

export const workspaceSchema = z.object({
  name: z.string().min(2),
  slug: z.string().min(2),
});

export const projectSchema = z.object({
  key: z.string().min(2).max(10).regex(/^[A-Z][A-Z0-9]+$/),
  name: z.string().min(2),
  description: z.string().optional(),
});

export const boardSchema = z.object({
  name: z.string().min(2),
  type: z.enum(["kanban", "scrum"]),
  columns: z
    .array(
      z.object({
        name: z.string().min(1),
        status: z.string().min(1),
        position: z.number().min(0),
        wip_limit: z.number().min(1).optional(),
      })
    )
    .min(1),
});

export const issueSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  type: z.enum(["Epic", "Story", "Task", "Bug", "Sub-task"]),
  priority: z.enum(["Lowest", "Low", "Medium", "High", "Highest"]),
  status: z.enum(["To Do", "In Progress", "In Review", "QA", "Done", "Blocked"]),
  assignee_id: z.string().optional(),
});
