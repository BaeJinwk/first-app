import { useState } from 'react';
import type { Todo, Priority } from '../types/todo';

interface Props {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onUpdate: (id: string, input: { title?: string; priority?: Priority }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const priorityLabel: Record<Priority, string> = {
  low: '낮음',
  medium: '보통',
  high: '높음',
};

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);

  async function handleSave() {
    const trimmed = editTitle.trim();
    if (!trimmed) return;
    await onUpdate(todo.id, { title: trimmed, priority: editPriority });
    setEditing(false);
  }

  function handleCancel() {
    setEditTitle(todo.title);
    setEditPriority(todo.priority);
    setEditing(false);
  }

  return (
    <li className={`todo-item priority-${todo.priority} ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={(e) => onToggle(todo.id, e.target.checked)}
        className="todo-checkbox"
      />

      {editing ? (
        <div className="edit-area">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSave();
              if (e.key === 'Escape') handleCancel();
            }}
            autoFocus
            className="edit-input"
          />
          <select
            value={editPriority}
            onChange={(e) => setEditPriority(e.target.value as Priority)}
            className="priority-select"
          >
            <option value="low">낮음</option>
            <option value="medium">보통</option>
            <option value="high">높음</option>
          </select>
          <button onClick={handleSave} className="save-btn">저장</button>
          <button onClick={handleCancel} className="cancel-btn">취소</button>
        </div>
      ) : (
        <div className="todo-content">
          <span className="todo-title">{todo.title}</span>
          <span className={`priority-badge priority-${todo.priority}`}>
            {priorityLabel[todo.priority]}
          </span>
        </div>
      )}

      {!editing && (
        <div className="todo-actions">
          <button onClick={() => setEditing(true)} className="edit-btn" title="수정">✏️</button>
          <button onClick={() => onDelete(todo.id)} className="delete-btn" title="삭제">🗑️</button>
        </div>
      )}
    </li>
  );
}
