import type { Priority } from '../types/task';

type PriorityFilter = Priority | 'all';

interface FilterBarProps {
  priorityFilter: PriorityFilter;
  searchText: string;
  onPriorityChange: (p: PriorityFilter) => void;
  onSearchChange: (text: string) => void;
}

const PRIORITY_TABS: { value: PriorityFilter; label: string }[] = [
  { value: 'all', label: '全て' },
  { value: 'high', label: '高' },
  { value: 'medium', label: '中' },
  { value: 'low', label: '低' },
];

export function FilterBar({
  priorityFilter,
  searchText,
  onPriorityChange,
  onSearchChange,
}: FilterBarProps) {
  return (
    <div className="max-w-2xl mx-auto px-4 py-3 flex flex-col gap-2">
      <div className="flex gap-1">
        {PRIORITY_TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => onPriorityChange(tab.value)}
            className={`px-3 py-1 text-sm rounded-full font-medium transition-colors ${
              priorityFilter === tab.value
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <input
        type="text"
        value={searchText}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="タスクを検索..."
        className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>
  );
}
