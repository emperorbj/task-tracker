import React from 'react';
import { Pressable, Text } from 'react-native';
import { useTheme } from '@/theme';
import { createButtonStyles } from './Button.styles';

export type ButtonVariant = 'primary' | 'secondary';

export interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
}

export function Button({ label, onPress, variant = 'primary', disabled }: ButtonProps) {
  const theme = useTheme();
  const styles = createButtonStyles(theme);

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.container,
        variant === 'primary' ? styles.primary : styles.secondary,
        pressed && { opacity: 0.8 },
      ]}
    >
      <Text style={[styles.label, variant === 'primary' && styles.primaryLabel]}>
        {label}
      </Text>
    </Pressable>
  );
}
