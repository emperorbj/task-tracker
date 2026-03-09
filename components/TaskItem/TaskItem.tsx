import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { createTaskItemStyles } from './TaskItem.styles';
import type { Task } from '@/types/task';

export interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
}

function TaskItemComponent({ task, onToggle }: TaskItemProps) {
  const theme = useTheme();
  const styles = createTaskItemStyles(theme);

  return (
    <Pressable
      onPress={() => onToggle(task.id)}
      style={({ pressed }) => [styles.container, pressed && { opacity: 0.7 }]}
    >
      <View style={[styles.checkbox, task.completed && styles.checkboxChecked]}>
        {task.completed && (
          <Text style={{ color: '#fff', fontSize: 14 }}>✓</Text>
        )}
      </View>
      <Text style={[styles.title, task.completed && styles.titleCompleted]} numberOfLines={1}>
        {task.title}
      </Text>
    </Pressable>
  );
}

export const TaskItem = React.memo(TaskItemComponent);
