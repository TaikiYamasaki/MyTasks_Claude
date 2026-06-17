import type { Task } from '../types/task';

const STORAGE_KEY = 'myapp_tasks';

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Task[];
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.error('localStorage への保存に失敗しました:', e);
    window.alert(
      'タスクの保存に失敗しました。ブラウザのストレージ容量を確認してください。'
    );
  }
}
