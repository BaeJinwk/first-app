export type FilterType = 'all' | 'active' | 'completed';

interface Props {
  current: FilterType;
  onChange: (filter: FilterType) => void;
  totalCount: number;
  activeCount: number;
}

export function TodoFilter({ current, onChange, totalCount, activeCount }: Props) {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: `전체 (${totalCount})` },
    { value: 'active', label: `진행중 (${activeCount})` },
    { value: 'completed', label: `완료 (${totalCount - activeCount})` },
  ];

  return (
    <div className="todo-filter">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`filter-btn ${current === value ? 'active' : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
