"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { Todo } from "@/lib/todos";

export default function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
}: {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  function startEditing() {
    setDraft(todo.title);
    setEditing(true);
  }

  function commit() {
    onEdit(todo.id, draft);
    setEditing(false);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") commit();
    if (event.key === "Escape") setEditing(false);
  }

  return (
    <li className="flex items-center gap-3 px-3 py-2">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark "${todo.title}" as ${
          todo.completed ? "active" : "complete"
        }`}
        className="size-4 shrink-0 accent-slate-900"
      />

      {editing ? (
        <input
          ref={inputRef}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={commit}
          onKeyDown={handleKeyDown}
          aria-label="Edit todo"
          className="flex-1 rounded border border-slate-300 px-2 py-1 outline-none focus:border-slate-900"
        />
      ) : (
        <button
          type="button"
          onDoubleClick={startEditing}
          onClick={startEditing}
          className={
            todo.completed
              ? "flex-1 truncate text-left text-slate-400 line-through"
              : "flex-1 truncate text-left"
          }
        >
          {todo.title}
        </button>
      )}

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete "${todo.title}"`}
        className="shrink-0 rounded px-2 py-1 text-sm text-slate-400 hover:bg-slate-100 hover:text-red-600"
      >
        Delete
      </button>
    </li>
  );
}
