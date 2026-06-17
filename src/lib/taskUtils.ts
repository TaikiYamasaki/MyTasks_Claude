import type { Task, Priority } from '../types/task';

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

export function createTask(
  fields: Pick<Task, 'title' | 'priority' | 'dueDate' | 'memo'>
): Task {
  return {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...fields,
  };
}

export function sortTasks(tasks: Task[]): Task[] {
  return [...tasks].sort((a, b) => {
    // 1. 優先度
    const pDiff = PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];
    if (pDiff !== 0) return pDiff;

    // 2. 期限日（null は末尾）
    if (a.dueDate && b.dueDate) return a.dueDate.localeCompare(b.dueDate);
    if (a.dueDate) return -1;
    if (b.dueDate) return 1;

    // 3. 作成日時（古い順）
    return a.createdAt.localeCompare(b.createdAt);
  });
}

export function filterTasks(
  tasks: Task[],
  priorityFilter: Priority | 'all',
  searchText: string
): Task[] {
  const query = searchText.trim().toLowerCase();
  return tasks.filter((t) => {
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    if (query) {
      const inTitle = t.title.toLowerCase().includes(query);
      const inMemo = t.memo.toLowerCase().includes(query);
      if (!inTitle && !inMemo) return false;
    }
    return true;
  });
}

export function isOverdue(task: Task): boolean {
  if (!task.dueDate) return false;
  const today = new Date().toISOString().slice(0, 10);
  return task.dueDate < today;
}
