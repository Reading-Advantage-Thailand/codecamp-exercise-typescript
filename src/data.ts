interface SimpleUser {
  id: number;
  name: string;
  email: string;
  department: string;
}

const users: readonly SimpleUser[] = [
  { id: 1, name: "Alice", email: "alice@example.com", department: "Engineering" },
  { id: 2, name: "Bob", email: "bob@example.com", department: "Design" },
  { id: 3, name: "Carol", email: "carol@example.com", department: "Engineering" },
  { id: 4, name: "David", email: "david@example.com", department: "Product" },
];

function getUserNames(users: readonly SimpleUser[]): string[] {
  return users.map((u) => u.name);
}

function getEngineers(users: readonly SimpleUser[]): SimpleUser[] {
  return users.filter((u) => u.department === "Engineering");
}

function findUser(users: readonly SimpleUser[], id: number): SimpleUser | undefined {
  return users.find((u) => u.id === id);
}

function countByDepartment(users: readonly SimpleUser[]): Record<string, number> {
  return users.reduce<Record<string, number>>((acc, user) => {
    acc[user.department] = (acc[user.department] ?? 0) + 1;
    return acc;
  }, {});
}

export { users, getUserNames, getEngineers, findUser, countByDepartment };
export type { SimpleUser };
