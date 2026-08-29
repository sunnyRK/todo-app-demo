"use client";

import { useState } from "react";
import { filterTodos, type Filter } from "@/lib/todos";
import { useTodos } from "@/lib/useTodos";
import AddTodoForm from "./AddTodoForm";
import FilterBar from "./FilterBar";
import TodoItem from "./TodoItem";

export default function TodoApp() {
  const {
    todos,
    loaded,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  } = useTodos();
  const [filter, setFilter] = useState<Filter>("all");

  const visible = filterTodos(todos, filter);
  const activeCount = todos.filter((t) => !t.completed).length;
  const doneCount = todos.length - activeCount;

  return (
    <div className="flex flex-col gap-4">
      <AddTodoForm onAdd={addTodo} />

      <FilterBar filter={filter} onChange={setFilter} />

      {!loaded ? (
        <p className="py-8 text-center text-sm text-slate-400">Loading…</p>
      ) : visible.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-500">
          {todos.length === 0
            ? "Nothing here yet. Add your first todo above."
            : "No todos match this filter."}
        </p>
      ) : (
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-lg border border-slate-200 bg-white">
          {visible.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onEdit={editTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}

      {loaded && todos.length > 0 && (
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>
            {activeCount} {activeCount === 1 ? "item" : "items"} left
          </span>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={clearCompleted}
              className="rounded px-2 py-1 hover:bg-slate-200 hover:text-slate-900"
            >
              Clear completed
            </button>
          )}
        </div>
      )}
    </div>
  );
}
