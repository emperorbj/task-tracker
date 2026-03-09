import React, { useState, useCallback } from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/theme';
import { ThemedTextInput } from '@/components/ui/TextInput';
import { Button } from '@/components/ui/Button';
import { createTaskInputStyles } from './TaskInput.styles';

export interface TaskInputProps {
  onAdd: (title: string) => void;
  disabled?: boolean;
}

export function TaskInput({ onAdd, disabled }: TaskInputProps) {
  const theme = useTheme();
  const styles = createTaskInputStyles(theme);
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleAdd = useCallback(() => {
    const trimmed = value.trim();
    if (trimmed === '') {
      setError('Task title cannot be empty');
      return;
    }
    setError(null);
    onAdd(trimmed);
    setValue('');
  }, [value, onAdd]);

  return (
    <View>
      <View style={styles.row}>
        <View style={styles.inputWrap}>
          <ThemedTextInput
            value={value}
            onChangeText={(text) => {
              setValue(text);
              if (error) setError(null);
            }}
            placeholder="What needs to be done?"
            error={!!error}
            editable={!disabled}
            onSubmitEditing={handleAdd}
          />
        </View>
        <Button label="Add" onPress={handleAdd} disabled={disabled} />
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}
