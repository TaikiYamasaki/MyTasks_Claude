import { useState, useEffect } from 'react';
import type { Task } from '../types/task';
import { loadTasks, saveTasks } from '../lib/storage';
import { createTask } from '../lib/taskUtils';

type NewTaskFields = Pick<Task, 'title' | 'priority' | 'dueDate' | 'memo'>;

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  function addTask(fields: NewTaskFields): void {
    setTasks((prev) => [...prev, createTask(fields)]);
  }

  function deleteTask(id: string): void {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  // 完了 = 即削除
  function completeTask(id: string): void {
    deleteTask(id);
  }

  function updateTask(id: string, patch: Partial<Omit<Task, 'id' | 'createdAt'>>): void {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...patch } : t))
    );
  }

  return { tasks, addTask, deleteTask, completeTask, updateTask };
}
