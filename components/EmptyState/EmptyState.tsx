import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/theme';
import { createEmptyStateStyles } from './EmptyState.styles';
import type { TaskFilter } from '@/types/task';

const MESSAGES: Record<TaskFilter, string> = {
  all: 'No tasks yet. Add one above!',
  active: 'No active tasks.',
  completed: 'No completed tasks.',
};

export interface EmptyStateProps {
  filter: TaskFilter;
}

export function EmptyState({ filter }: EmptyStateProps) {
  const theme = useTheme();
  const styles = createEmptyStateStyles(theme);

  return (
    <View style={styles.container}>
      <Text style={styles.message}>{MESSAGES[filter]}</Text>
    </View>
  );
}
