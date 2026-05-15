import { z } from "zod";

export const userSchema = z.object({
  id: z.number(),
  name: z.string().min(1),
  email: z.string().email(),
  role: z.string(),
  skills: z.array(z.string()),
  joinedAt: z.coerce.date(),
});

export type ValidatedUser = z.infer<typeof userSchema>;

export const projectSchema = z.object({
  id: z.number(),
  title: z.string().min(1),
  description: z.string(),
  status: z.enum(["planning", "in-progress", "completed", "archived"]),
  tags: z.array(z.string()),
  createdAt: z.coerce.date(),
});

export type ValidatedProject = z.infer<typeof projectSchema>;

export function parseUser(data: unknown): ValidatedUser {
  return userSchema.parse(data);
}

export function parseProject(data: unknown): ValidatedProject {
  return projectSchema.parse(data);
}
