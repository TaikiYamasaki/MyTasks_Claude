import type { Task } from '../types/task';
import { TaskCard } from './TaskCard';

interface TaskListProps {
  tasks: Task[];
  allTasksEmpty: boolean;
  onComplete: (id: string) => void;
  onDelete: (id: string) => void;
  onUpdate: (id: string, patch: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
}

export function TaskList({ tasks, allTasksEmpty, onComplete, onDelete, onUpdate }: TaskListProps) {
  if (allTasksEmpty) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-4xl mb-3">✓</div>
        <p className="text-sm">タスクはありません。<br />＋ ボタンで追加しましょう！</p>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-sm">条件に一致するタスクがありません</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskCard
            task={task}
            onComplete={onComplete}
            onDelete={onDelete}
            onUpdate={onUpdate}
          />
        </li>
      ))}
    </ul>
  );
}
