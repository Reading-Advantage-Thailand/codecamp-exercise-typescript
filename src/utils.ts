function formatName(first: string, last: string): string {
  return `${first} ${last}`;
}

function calculateAge(birthYear: number): number {
  return new Date().getFullYear() - birthYear;
}

function getGreeting(name: string, timeOfDay: "morning" | "afternoon" | "evening"): string {
  if (timeOfDay === "morning") return `Good morning, ${name}!`;
  if (timeOfDay === "afternoon") return `Good afternoon, ${name}!`;
  return `Good evening, ${name}!`;
}

function formatValue(value: string | number | boolean): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  return String(value);
}

/**
 * Finds an item by ID in an array of objects.
 */
function findById<T extends { id: string | number }>(
  items: T[], 
  id: string | number
): T | null {
  return items.find((item: T): boolean => item.id === id) || null;
}

/**
 * Generic API fetch wrapper with early return null checks.
 */
async function apiFetch<T>(url: string | null): Promise<T | null> {
  if (!url) return null; // Early return for null check
  
  try {
    const response = await fetch(url);
    if (!response.ok) return null;
    return (await response.json()) as T;
  } catch (error) {
    return null;
  }
}

export { formatName, calculateAge, getGreeting, formatValue, findById, apiFetch };
