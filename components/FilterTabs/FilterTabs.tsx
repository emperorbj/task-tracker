import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useTheme } from '@/theme';
import { createFilterTabsStyles } from './FilterTabs.styles';
import type { TaskFilter } from '@/types/task';

const FILTER_LABELS: Record<TaskFilter, string> = {
  all: 'All',
  active: 'Active',
  completed: 'Completed',
};

export interface FilterTabsProps {
  filter: TaskFilter;
  onFilterChange: (filter: TaskFilter) => void;
}

export function FilterTabs({ filter, onFilterChange }: FilterTabsProps) {
  const theme = useTheme();
  const styles = createFilterTabsStyles(theme);
  const filters: TaskFilter[] = ['all', 'active', 'completed'];

  return (
    <View style={styles.container}>
      {filters.map((f) => (
        <Pressable
          key={f}
          onPress={() => onFilterChange(f)}
          style={[styles.tab, filter === f && styles.tabActive]}
        >
          <Text style={[styles.tabLabel, filter === f && styles.tabLabelActive]}>
            {FILTER_LABELS[f]}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
