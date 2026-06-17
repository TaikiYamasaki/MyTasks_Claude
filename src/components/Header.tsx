interface HeaderProps {
  visibleCount: number;
  overdueCount: number;
  onOpenModal: () => void;
}

export function Header({ visibleCount, overdueCount, onOpenModal }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <h1 className="text-xl font-bold text-gray-900 shrink-0">MyTasks</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>残り {visibleCount} 件</span>
            {overdueCount > 0 && (
              <span className="px-2 py-0.5 bg-red-100 text-red-600 rounded-full font-medium">
                期限切れ {overdueCount} 件
              </span>
            )}
          </div>
        </div>
        <button
          onClick={onOpenModal}
          className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 active:bg-blue-800 transition-colors"
        >
          <span className="text-lg leading-none">＋</span>
          タスクを追加
        </button>
      </div>
    </header>
  );
}
