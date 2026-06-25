import type { Todo, CreateTodoInput, UpdateTodoInput } from '../types/todo';

// Supabase 연결 시 이 파일만 교체하면 됩니다.
// import { supabase } from '../lib/supabase';

const STORAGE_KEY = 'todos';

function loadFromStorage(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveToStorage(todos: Todo[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export const todoService = {
  async getAll(): Promise<Todo[]> {
    return loadFromStorage();
  },

  async create(input: CreateTodoInput): Promise<Todo> {
    const todos = loadFromStorage();
    const now = new Date().toISOString();
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      title: input.title,
      priority: input.priority,
      completed: false,
      created_at: now,
      updated_at: now,
    };
    saveToStorage([...todos, newTodo]);
    return newTodo;
  },

  async update(id: string, input: UpdateTodoInput): Promise<Todo> {
    const todos = loadFromStorage();
    const index = todos.findIndex((t) => t.id === id);
    if (index === -1) throw new Error(`Todo ${id} not found`);
    const updated: Todo = { ...todos[index], ...input, updated_at: new Date().toISOString() };
    todos[index] = updated;
    saveToStorage(todos);
    return updated;
  },

  async remove(id: string): Promise<void> {
    const todos = loadFromStorage();
    saveToStorage(todos.filter((t) => t.id !== id));
  },
};

/*
 * Supabase 전환 시 아래처럼 교체하세요:
 *
 * import { supabase } from '../lib/supabase';
 *
 * export const todoService = {
 *   async getAll() {
 *     const { data, error } = await supabase.from('todos').select('*').order('created_at');
 *     if (error) throw error;
 *     return data as Todo[];
 *   },
 *   async create(input: CreateTodoInput) {
 *     const { data, error } = await supabase.from('todos').insert(input).select().single();
 *     if (error) throw error;
 *     return data as Todo;
 *   },
 *   async update(id: string, input: UpdateTodoInput) {
 *     const { data, error } = await supabase.from('todos').update(input).eq('id', id).select().single();
 *     if (error) throw error;
 *     return data as Todo;
 *   },
 *   async remove(id: string) {
 *     const { error } = await supabase.from('todos').delete().eq('id', id);
 *     if (error) throw error;
 *   },
 * };
 */
