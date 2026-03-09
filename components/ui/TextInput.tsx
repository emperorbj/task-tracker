import React from 'react';
import { TextInput as RNTextInput, TextInputProps} from 'react-native';
import { useTheme } from '@/theme';
import { createTextInputStyles } from './TextInput.styles';

export interface ThemedTextInputProps extends Omit<TextInputProps, 'style'> {
  error?: boolean;
}

export function ThemedTextInput({ error, ...props }: ThemedTextInputProps) {
  const theme = useTheme();
  const styles = createTextInputStyles(theme);

  return (
    <RNTextInput
      placeholderTextColor={theme.textSecondary}
      style={[styles.input, error && styles.inputError]}
      {...props}
    />
  );
}
