import { StyleSheet } from 'react-native';

export const createTextInputStyles = (colors: {
  background: string;
  text: string;
  border: string;
  error: string;
}) =>
  StyleSheet.create({
    input: {
      backgroundColor: colors.background,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      paddingVertical: 12,
      paddingHorizontal: 16,
      fontSize: 16,
      color: colors.text,
      minHeight: 48,
    },
    inputError: {
      borderColor: colors.error,
    },
  });
