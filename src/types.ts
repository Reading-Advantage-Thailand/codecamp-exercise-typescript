import { z } from "zod";

export const UserRoleSchema = z.enum(["developer", "admin", "user", "guest"]);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const ProjectStatusSchema = z.enum(["planning", "in-progress", "completed", "archived"]);
export type ProjectStatus = z.infer<typeof ProjectStatusSchema>;

/**
 * User interface derived from Zod Schema
 */
export const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  role: UserRoleSchema,
  skills: z.array(z.string()),
  joinedAt: z.date(),
});
export type User = z.infer<typeof UserSchema>;

/**
 * Project interface derived from Zod Schema
 */
export const ProjectSchema = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  owner: UserSchema,
  status: ProjectStatusSchema,
  tags: z.array(z.string()),
  createdAt: z.date(),
});
export type Project = z.infer<typeof ProjectSchema>;

const userName: string = "Alice";
const userAge: number = 25;
const isActive: boolean = true;

// Runtime validation demonstration
const user: User = UserSchema.parse({
  id: 1,
  name: "Alice Johnson",
  email: "alice@example.com",
  role: "developer",
  skills: ["TypeScript", "React", "Node.js"],
  joinedAt: new Date("2026-01-15"),
});

const project: Project = ProjectSchema.parse({
  id: 1,
  title: "Portfolio Website",
  description: "A personal portfolio built with HTML, CSS, and JavaScript",
  owner: user,
  status: "in-progress",
  tags: ["frontend", "portfolio"],
  createdAt: new Date("2026-03-01"),
});

export { userName, userAge, isActive, user, project };
