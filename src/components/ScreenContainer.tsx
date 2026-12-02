import type { ReactNode } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme';

interface ScreenContainerProps {
  children: ReactNode;
  edges?: Edge[];
  style?: ViewStyle;
}

/**
 * Shared safe-area wrapper that applies the active theme background.
 */
export function ScreenContainer({
  children,
  edges = ['top', 'bottom'],
  style,
}: ScreenContainerProps) {
  const { colors } = useAppTheme();

  return (
    <SafeAreaView
      edges={edges}
      style={[styles.root, { backgroundColor: colors.background }, style]}
    >
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
