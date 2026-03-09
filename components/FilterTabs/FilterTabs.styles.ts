import { StyleSheet } from 'react-native';

export const createFilterTabsStyles = (colors: {
  primary: string;
  text: string;
  textSecondary: string;
  border: string;
}) =>
  StyleSheet.create({
    container: {
      flexDirection: 'row',
      marginBottom: 16,
      gap: 0,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 8,
      overflow: 'hidden',
    },
    tab: {
      flex: 1,
      paddingVertical: 12,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tabActive: {
      backgroundColor: colors.primary,
    },
    tabLabel: {
      fontSize: 14,
      fontWeight: '500',
      color: colors.textSecondary,
    },
    tabLabelActive: {
      color: '#fff',
      fontWeight: '600',
    },
  });
