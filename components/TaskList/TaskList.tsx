import React from 'react';
import { FlatList, ListRenderItem } from 'react-native';
import { TaskItem } from '@/components/TaskItem/TaskItem';
import type { Task } from '@/types/task';

export interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
}

function TaskListComponent({ tasks, onToggle }: TaskListProps) {
  const renderItem: ListRenderItem<Task> = ({ item }) => (
    <TaskItem task={item} onToggle={onToggle} />
  );

  return (
    <FlatList
      data={tasks}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ paddingBottom: 24 }}
    />
  );
}

export const TaskList = React.memo(TaskListComponent);
