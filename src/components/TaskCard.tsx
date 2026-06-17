import { useState, useRef, useEffect } from 'react';
import type { Task, Priority } from '../types/task';
import { isOverdue } from '../lib/taskUtils';

interface TaskCardProps {
  task: Task;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
}

const PRIORITY_LABEL: Record<Priority, string> = { high: '高', medium: '中', low: '低' };
const PRIORITY_CYCLE: Record<Priority, Priority> = { high: 'medium', medium: 'low', low: 'high' };
const PRIORITY_STYLE: Record<Priority, string> = {
  high: 'bg-red-100 text-red-700',
  medium: 'bg-yellow-100 text-yellow-700',
  low: 'bg-gray-100 text-gray-500',
};

export function TaskCard({ task, onComplete, onDelete, onUpdate }: TaskCardProps) {
  const overdue = isOverdue(task);
  const [completing, setCompleting] = useState(false);

  // タイトルインライン編集
  const [editingTitle, setEditingTitle] = useState(false);
  const [titleDraft, setTitleDraft] = useState(task.title);
  const titleInputRef = useRef<HTMLInputElement>(null);

  // メモ展開編集
  const [editingMemo, setEditingMemo] = useState(false);
  const [memoDraft, setMemoDraft] = useState(task.memo);
  const memoRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (editingTitle) titleInputRef.current?.focus();
  }, [editingTitle]);

  useEffect(() => {
    if (editingMemo) memoRef.current?.focus();
  }, [editingMemo]);

  function commitTitle() {
    const trimmed = titleDraft.trim();
    if (trimmed) onUpdate(task.id, { title: trimmed });
    else setTitleDraft(task.title); // 空なら元に戻す
    setEditingTitle(false);
  }

  function commitMemo() {
    onUpdate(task.id, { memo: memoDraft.trim() });
    setEditingMemo(false);
  }

  function handleComplete() {
    setCompleting(true);
    setTimeout(() => onComplete(task.id), 200);
  }

  return (
    <div
      className={`rounded-lg border px-4 py-3 shadow-sm transition-all duration-200 ${
        completing ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      } ${overdue ? 'bg-red-50 border-red-200' : 'bg-white border-gray-200'}`}
    >
      <div className="flex items-start gap-3">
        {/* 完了チェックボックス */}
        <input
          type="checkbox"
          onChange={handleComplete}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-blue-600"
        />

        {/* メインコンテンツ */}
        <div className="flex-1 min-w-0">
          {/* タイトル行 */}
          <div className="flex items-center gap-2 flex-wrap">
            {editingTitle ? (
              <input
                ref={titleInputRef}
                value={titleDraft}
                onChange={(e) => setTitleDraft(e.target.value)}
                onBlur={commitTitle}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitTitle();
                  if (e.key === 'Escape') { setTitleDraft(task.title); setEditingTitle(false); }
                }}
                className="flex-1 min-w-0 text-sm font-medium px-1 border-b border-blue-400 outline-none bg-transparent"
              />
            ) : (
              <span
                onClick={() => { setTitleDraft(task.title); setEditingTitle(true); }}
                className="text-sm font-medium text-gray-900 cursor-text hover:text-blue-700 truncate"
                title={task.title}
              >
                {task.title}
              </span>
            )}

            {/* 優先度バッジ（クリックでサイクル） */}
            <button
              onClick={() => onUpdate(task.id, { priority: PRIORITY_CYCLE[task.priority] })}
              className={`shrink-0 px-2 py-0.5 text-xs font-medium rounded-full transition-colors ${PRIORITY_STYLE[task.priority]}`}
            >
              {PRIORITY_LABEL[task.priority]}
            </button>
          </div>

          {/* 期限日 */}
          <div className="mt-1 flex items-center gap-3">
            <input
              type="date"
              value={task.dueDate ?? ''}
              onChange={(e) =>
                onUpdate(task.id, { dueDate: e.target.value || null })
              }
              className={`text-xs border-none bg-transparent outline-none cursor-pointer ${
                overdue ? 'text-red-600 font-semibold' : 'text-gray-400'
              }`}
            />

            {/* メモアイコン */}
            <button
              onClick={() => { setMemoDraft(task.memo); setEditingMemo(!editingMemo); }}
              className={`text-xs flex items-center gap-1 transition-colors ${
                task.memo ? 'text-blue-500 hover:text-blue-700' : 'text-gray-300 hover:text-gray-500'
              }`}
              title={task.memo || 'メモを追加'}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              {task.memo ? 'メモあり' : 'メモ'}
            </button>
          </div>

          {/* メモ編集エリア */}
          {editingMemo && (
            <textarea
              ref={memoRef}
              value={memoDraft}
              onChange={(e) => setMemoDraft(e.target.value)}
              onBlur={commitMemo}
              rows={3}
              placeholder="メモを入力..."
              className="mt-2 w-full text-xs px-2 py-1.5 border border-gray-200 rounded-md outline-none resize-none focus:ring-2 focus:ring-blue-400"
            />
          )}
        </div>

        {/* 削除ボタン */}
        <button
          onClick={() => onDelete(task.id)}
          className="shrink-0 p-1 text-gray-300 hover:text-red-500 transition-colors"
          title="削除"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
