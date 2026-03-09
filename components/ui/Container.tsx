import React from 'react';
import { View, StyleProp, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/theme';
import { createContainerStyles } from './Container.styles';

export interface ContainerProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export function Container({ children, style }: ContainerProps) {
  const theme = useTheme();
  const styles = createContainerStyles(theme);

  return <SafeAreaView style={[styles.container, style]} edges={['top']}>{children}</SafeAreaView>;
}
