import { useState, useEffect, useCallback } from 'react';
import { todoService } from '../services/todoService';
import type { Todo, CreateTodoInput, UpdateTodoInput } from '../types/todo';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = useCallback(async () => {
    try {
      setLoading(true);
      const data = await todoService.getAll();
      setTodos(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load todos');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = useCallback(async (input: CreateTodoInput) => {
    const newTodo = await todoService.create(input);
    setTodos((prev) => [...prev, newTodo]);
  }, []);

  const addTodos = useCallback(async (inputs: CreateTodoInput[]) => {
    const created = await Promise.all(inputs.map((input) => todoService.create(input)));
    setTodos((prev) => [...prev, ...created]);
  }, []);

  const toggleTodo = useCallback(async (id: string, completed: boolean) => {
    const updated = await todoService.update(id, { completed });
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }, []);

  const updateTodo = useCallback(async (id: string, input: UpdateTodoInput) => {
    const updated = await todoService.update(id, input);
    setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
  }, []);

  const deleteTodo = useCallback(async (id: string) => {
    await todoService.remove(id);
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { todos, loading, error, addTodo, addTodos, toggleTodo, updateTodo, deleteTodo };
}
