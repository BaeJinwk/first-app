import { useState, useMemo } from 'react';
import { useTodos } from './hooks/useTodos';
import { TodoForm } from './components/TodoForm';
import { TodoItem } from './components/TodoItem';
import { TodoFilter, type FilterType } from './components/TodoFilter';
import './App.css';

export default function App() {
  const { todos, loading, error, addTodo, addTodos, toggleTodo, updateTodo, deleteTodo } = useTodos();
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = useMemo(() => {
    switch (filter) {
      case 'active': return todos.filter((t) => !t.completed);
      case 'completed': return todos.filter((t) => t.completed);
      default: return todos;
    }
  }, [todos, filter]);

  const activeCount = useMemo(() => todos.filter((t) => !t.completed).length, [todos]);

  if (loading) return <div className="loading">불러오는 중...</div>;
  if (error) return <div className="error">오류: {error}</div>;

  return (
    <div className="app">
      <header className="app-header">
        <h1>할 일 목록</h1>
      </header>

      <main className="app-main">
        <TodoForm onAdd={addTodo} onAddMany={addTodos} />

        <TodoFilter
          current={filter}
          onChange={setFilter}
          totalCount={todos.length}
          activeCount={activeCount}
        />

        {filtered.length === 0 ? (
          <p className="empty-state">
            {filter === 'all' ? '할 일을 추가해보세요!' : '해당하는 항목이 없습니다.'}
          </p>
        ) : (
          <ul className="todo-list">
            {filtered.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onUpdate={updateTodo}
                onDelete={deleteTodo}
              />
            ))}
          </ul>
        )}
      </main>
    </div>
  );
}
