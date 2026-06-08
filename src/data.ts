import { z } from "zod";

/**
 * Zod schema for runtime validation of user data
 */
export const DataUserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
  department: z.string(),
});

/**
 * Standalone interface inferred from Zod schema
 */
export type DataUser = z.infer<typeof DataUserSchema>;

const rawUsers = [
  { id: 1, name: "Alice", email: "alice@example.com", department: "Engineering" },
  { id: 2, name: "Bob", email: "bob@example.com", department: "Design" },
  { id: 3, name: "Carol", email: "carol@example.com", department: "Engineering" },
  { id: 4, name: "David", email: "david@example.com", department: "Product" },
];

// Runtime validation using Zod parse
const users: readonly DataUser[] = z.array(DataUserSchema).parse(rawUsers);

function getUserNames(usersList: readonly DataUser[]): string[] {
  return usersList.map((u: DataUser): string => u.name);
}

function getEngineers(usersList: readonly DataUser[]): DataUser[] {
  return usersList.filter((u: DataUser): boolean => u.department === "Engineering");
}

function findUser(usersList: readonly DataUser[], id: number): DataUser | undefined {
  return usersList.find((u: DataUser): boolean => u.id === id);
}

interface DepartmentCount {
  [key: string]: number;
}

function countByDepartment(usersList: readonly DataUser[]): DepartmentCount {
  const initialValue: DepartmentCount = {};
  return usersList.reduce<DepartmentCount>((acc, user) => {
    acc[user.department] = (acc[user.department] || 0) + 1;
    return acc;
  }, initialValue);
}

export { users, getUserNames, getEngineers, findUser, countByDepartment };
