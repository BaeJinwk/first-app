import { useState, type FormEvent } from 'react';
import type { CreateTodoInput, Priority } from '../types/todo';

interface Props {
  onAdd: (input: CreateTodoInput) => Promise<void>;
}

export function TodoForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setSubmitting(true);
    try {
      await onAdd({ title: trimmed, priority });
      setTitle('');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        type="text"
        placeholder="할 일을 입력하세요..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={submitting}
        className="todo-input"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value as Priority)}
        disabled={submitting}
        className="priority-select"
      >
        <option value="low">낮음</option>
        <option value="medium">보통</option>
        <option value="high">높음</option>
      </select>
      <button type="submit" disabled={submitting || !title.trim()} className="add-btn">
        추가
      </button>
    </form>
  );
}
