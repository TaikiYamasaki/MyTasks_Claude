import { useState } from 'react';
import { useTasks } from './hooks/useTasks';
import { sortTasks, filterTasks, isOverdue } from './lib/taskUtils';
import type { Priority } from './types/task';
import { Header } from './components/Header';
import { FilterBar } from './components/FilterBar';
import { TaskList } from './components/TaskList';
import { TaskModal } from './components/TaskModal';

type PriorityFilter = Priority | 'all';

function App() {
  const { tasks, addTask, deleteTask, completeTask, updateTask } = useTasks();
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all');
  const [searchText, setSearchText] = useState('');
  const [showModal, setShowModal] = useState(false);

  const sorted = sortTasks(tasks);
  const filtered = filterTasks(sorted, priorityFilter, searchText);
  const overdueCount = tasks.filter(isOverdue).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        visibleCount={filtered.length}
        overdueCount={overdueCount}
        onOpenModal={() => setShowModal(true)}
      />

      <FilterBar
        priorityFilter={priorityFilter}
        searchText={searchText}
        onPriorityChange={setPriorityFilter}
        onSearchChange={setSearchText}
      />

      <main className="max-w-2xl mx-auto px-4 pb-8">
        <TaskList
          tasks={filtered}
          allTasksEmpty={tasks.length === 0}
          onComplete={completeTask}
          onDelete={deleteTask}
          onUpdate={updateTask}
        />
      </main>

      {showModal && (
        <TaskModal
          onAdd={addTask}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}

export default App;
