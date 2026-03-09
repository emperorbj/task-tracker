import { StyleSheet } from 'react-native';

export const createTaskItemStyles = (colors: {
  text: string;
  textSecondary: string;
  border: string;
}) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 14,
      paddingHorizontal: 4,
      borderBottomWidth: 1,
      borderBottomColor: colors.border,
      gap: 12,
    },
    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 6,
      borderWidth: 2,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    checkboxChecked: {
      backgroundColor: colors.textSecondary,
      borderColor: colors.textSecondary,
    },
    title: {
      flex: 1,
      fontSize: 16,
      color: colors.text,
    },
    titleCompleted: {
      color: colors.textSecondary,
      textDecorationLine: 'line-through',
    },
  });
