export type Priority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  created_at: string;
  updated_at: string;
}

export type CreateTodoInput = Pick<Todo, 'title' | 'priority'>;
export type UpdateTodoInput = Partial<Pick<Todo, 'title' | 'completed' | 'priority'>>;
