import React from 'react';
import { Container } from '@/components/ui/Container';
import { TaskInput } from '@/components/TaskInput/TaskInput';
import { FilterTabs } from '@/components/FilterTabs/FilterTabs';
import { TaskList } from '@/components/TaskList/TaskList';
import { EmptyState } from '@/components/EmptyState/EmptyState';
import { useTasks } from '@/hooks/useTasks';

export default function TaskScreen() {
  const { filteredTasks, filter, setFilter, addTask, toggleTask, loaded } = useTasks();

  if (!loaded) {
    return null;
  }

  return (
    <Container>
      <TaskInput onAdd={addTask} />
      <FilterTabs filter={filter} onFilterChange={setFilter} />
      {filteredTasks.length === 0 ? (
        <EmptyState filter={filter} />
      ) : (
        <TaskList tasks={filteredTasks} onToggle={toggleTask} />
      )}
    </Container>
  );
}
