export type Todo = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
};

export type Filter = "all" | "active" | "done";

export const STORAGE_KEY = "todos";

export function createTodo(title: string): Todo {
  return {
    id:
      typeof crypto !== "undefined" && "randomUUID" in crypto
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2),
    title,
    completed: false,
    createdAt: Date.now(),
  };
}

/** Parses persisted data defensively — stored JSON may be stale or hand-edited. */
export function parseTodos(raw: string | null): Todo[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isTodo);
  } catch {
    return [];
  }
}

function isTodo(value: unknown): value is Todo {
  if (typeof value !== "object" || value === null) return false;
  const todo = value as Record<string, unknown>;
  return (
    typeof todo.id === "string" &&
    typeof todo.title === "string" &&
    typeof todo.completed === "boolean" &&
    typeof todo.createdAt === "number"
  );
}

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  if (filter === "active") return todos.filter((t) => !t.completed);
  if (filter === "done") return todos.filter((t) => t.completed);
  return todos;
}
