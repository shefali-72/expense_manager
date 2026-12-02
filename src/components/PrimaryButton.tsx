import { SymbolView, type SymbolViewProps } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { useAppTheme } from '@/theme';

interface PrimaryButtonProps {
  label: string;
  onPress: () => void;
  icon?: SymbolViewProps['name'];
  style?: ViewStyle;
}

/**
 * Primary call-to-action button with tactile press feedback and optional trailing icon.
 */
export function PrimaryButton({ label, onPress, icon, style }: PrimaryButtonProps) {
  const { colors, radii, spacing, typography } = useAppTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: pressed ? colors.primaryPressed : colors.primary,
          borderRadius: radii.lg,
          paddingVertical: spacing.lg,
          paddingHorizontal: spacing.xl,
        },
        style,
      ]}
    >
      <View style={styles.content}>
        <Text style={[typography.title, { color: colors.textInverse }]}>{label}</Text>
        {icon ? (
          <SymbolView
            name={icon}
            size={18}
            tintColor={colors.textInverse}
            fallback={<Text style={[typography.title, { color: colors.textInverse }]}>→</Text>}
          />
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 56,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
});
