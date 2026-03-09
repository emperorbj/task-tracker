import { StyleSheet } from 'react-native';

export const createButtonStyles = (colors: { primary: string; border: string; text: string }) =>
  StyleSheet.create({
    container: {
      paddingVertical: 12,
      paddingHorizontal: 20,
      borderRadius: 8,
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 44,
    },
    primary: {
      backgroundColor: colors.primary,
    },
    secondary: {
      backgroundColor: 'transparent',
      borderWidth: 1,
      borderColor: colors.border,
    },
    label: {
      fontSize: 16,
      fontWeight: '600',
      color: colors.text,
    },
    primaryLabel: {
      color: '#fff',
    },
  });
