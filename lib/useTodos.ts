"use client";

import { useCallback, useEffect, useState } from "react";
import { createTodo, parseTodos, STORAGE_KEY, type Todo } from "./todos";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  // Todos load after mount so server and first client render match.
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTodos(parseTodos(window.localStorage.getItem(STORAGE_KEY)));
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos, loaded]);

  const addTodo = useCallback((title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((prev) => [...prev, createTodo(trimmed)]);
  }, []);

  const editTodo = useCallback((id: string, title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: trimmed } : t))
    );
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }, []);

  return {
    todos,
    loaded,
    addTodo,
    editTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  };
}
