import { supabase } from '../lib/supabase';
import type { Todo, CreateTodoInput, UpdateTodoInput } from '../types/todo';

export const todoService = {
  async getAll(): Promise<Todo[]> {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('created_at', { ascending: true });
    if (error) throw error;
    return data as Todo[];
  },

  async create(input: CreateTodoInput): Promise<Todo> {
    const { data, error } = await supabase
      .from('todos')
      .insert(input)
      .select()
      .single();
    if (error) throw error;
    return data as Todo;
  },

  async update(id: string, input: UpdateTodoInput): Promise<Todo> {
    const { data, error } = await supabase
      .from('todos')
      .update(input)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    return data as Todo;
  },

  async remove(id: string): Promise<void> {
    const { error } = await supabase.from('todos').delete().eq('id', id);
    if (error) throw error;
  },
};
