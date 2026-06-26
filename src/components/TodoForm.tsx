import { useState, type FormEvent } from 'react';
import type { CreateTodoInput, Priority } from '../types/todo';
import { splitTaskWithAI } from '../lib/gemini';

interface Props {
  onAdd: (input: CreateTodoInput) => Promise<void>;
  onAddMany: (inputs: CreateTodoInput[]) => Promise<void>;
}

export function TodoForm({ onAdd, onAddMany }: Props) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [submitting, setSubmitting] = useState(false);

  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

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

  async function handleAiSplit() {
    const trimmed = aiInput.trim();
    if (!trimmed) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const subTasks = await splitTaskWithAI(trimmed);
      const inputs: CreateTodoInput[] = subTasks.map((s) => ({
        title: `[${s.category}] ${s.task}`,
        priority: 'medium' as Priority,
      }));
      await onAddMany(inputs);
      setAiInput('');
    } catch (e) {
      setAiError(e instanceof Error ? e.message : 'AI 오류가 발생했습니다.');
    } finally {
      setAiLoading(false);
    }
  }

  return (
    <div className="form-section">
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

      <div className="ai-splitter">
        <div className="ai-splitter-label">✨ AI 태스크 스플리터</div>
        <div className="ai-splitter-row">
          <input
            type="text"
            placeholder="큰 할 일을 입력하면 AI가 세부 작업으로 쪼개줍니다..."
            value={aiInput}
            onChange={(e) => setAiInput(e.target.value)}
            disabled={aiLoading}
            className="todo-input"
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAiSplit(); } }}
          />
          <button
            type="button"
            onClick={handleAiSplit}
            disabled={aiLoading || !aiInput.trim()}
            className="ai-btn"
          >
            {aiLoading ? 'AI가 작업 쪼개는 중...' : 'AI로 쪼개기'}
          </button>
        </div>
        {aiError && <p className="ai-error">{aiError}</p>}
      </div>
    </div>
  );
}
