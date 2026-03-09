import { StyleSheet } from 'react-native';

export const createTaskInputStyles = (colors: { error: string }) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      gap: 12,
      alignItems: 'flex-start',
      marginBottom: 8,
    },
    inputWrap: {
      flex: 1,
    },
    errorText: {
      fontSize: 13,
      color: colors.error,
      marginTop: 4,
    },
  });
