import { StyleSheet } from 'react-native';

export const createEmptyStateStyles = (colors: { textSecondary: string }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 48,
      paddingHorizontal: 24,
    },
    message: {
      fontSize: 16,
      color: colors.textSecondary,
      textAlign: 'center',
    },
  });
