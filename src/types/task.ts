export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  dueDate: string | null; // ISO 8601 日付文字列 ("2026-06-20") or null
  memo: string;
  createdAt: string;      // ISO 8601 タイムスタンプ
}
