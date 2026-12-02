import { SymbolView } from 'expo-symbols';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { CurrencyCode, CurrencyOption } from '@/models';
import { useAppTheme } from '@/theme';
import type { WelcomePreviewSummary } from '@/viewmodels';

interface WelcomeHeroCardProps {
  previewSummary: WelcomePreviewSummary;
  currencyOptions: CurrencyOption[];
  selectedCurrency: CurrencyCode;
  onSelectCurrency: (currency: CurrencyCode) => void;
}

/**
 * Interactive preview card showcasing a monthly wallet snapshot and quick currency switcher.
 */
export function WelcomeHeroCard({
  previewSummary,
  currencyOptions,
  selectedCurrency,
  onSelectCurrency,
}: WelcomeHeroCardProps) {
  const { colors, radii, spacing, typography } = useAppTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.heroCardBg,
          borderColor: colors.heroCardBorder,
          borderRadius: radii.xxl,
          padding: spacing.xl,
        },
      ]}
    >
      <View
        pointerEvents="none"
        style={[styles.glowCircleTop, { backgroundColor: 'rgba(45, 212, 191, 0.14)' }]}
      />
      <View
        pointerEvents="none"
        style={[styles.glowCircleBottom, { backgroundColor: 'rgba(20, 184, 166, 0.1)' }]}
      />

      <View style={styles.topRow}>
        <View style={styles.badgeRow}>
          <View style={[styles.liveDot, { backgroundColor: colors.accent }]} />
          <Text style={[typography.label, { color: colors.heroCardMuted }]}>
            MONTHLY SNAPSHOT
          </Text>
        </View>

        <View style={styles.currencyRow}>
          {currencyOptions.map((option) => {
            const isSelected = option.code === selectedCurrency;
            return (
              <Pressable
                key={option.code}
                accessibilityRole="button"
                accessibilityLabel={`Select ${option.label}`}
                accessibilityState={{ selected: isSelected }}
                onPress={() => onSelectCurrency(option.code)}
                style={[
                  styles.currencyChip,
                  {
                    borderRadius: radii.pill,
                    backgroundColor: isSelected
                      ? colors.accent
                      : 'rgba(255, 255, 255, 0.08)',
                  },
                ]}
              >
                <Text
                  style={[
                    typography.label,
                    {
                      color: isSelected ? '#06201E' : colors.heroCardMuted,
                    },
                  ]}
                >
                  {option.symbol} {option.code}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ marginTop: spacing.lg, marginBottom: spacing.xl }}>
        <Text style={[typography.caption, { color: colors.heroCardMuted }]}>
          Net Balance
        </Text>
        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={[typography.display, { color: colors.heroCardText, marginTop: spacing.xs }]}
        >
          {previewSummary.formattedBalance}
        </Text>
      </View>

      <View style={styles.metricsRow}>
        <View
          style={[
            styles.metricBox,
            {
              borderRadius: radii.lg,
              padding: spacing.md,
              backgroundColor: 'rgba(255, 255, 255, 0.07)',
            },
          ]}
        >
          <View style={styles.metricHeader}>
            <View style={[styles.metricIcon, { backgroundColor: 'rgba(52, 211, 153, 0.18)' }]}>
              <SymbolView
                name={{ ios: 'arrow.down.left', android: 'south_west', web: 'south_west' }}
                size={13}
                tintColor="#34D399"
                fallback={<Text style={{ color: '#34D399', fontSize: 12 }}>↓</Text>}
              />
            </View>
            <Text style={[typography.caption, { color: colors.heroCardMuted }]}>Income</Text>
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={[typography.title, { color: colors.heroCardText, marginTop: spacing.xs }]}
          >
            {previewSummary.formattedIncome}
          </Text>
        </View>

        <View
          style={[
            styles.metricBox,
            {
              borderRadius: radii.lg,
              padding: spacing.md,
              backgroundColor: 'rgba(255, 255, 255, 0.07)',
            },
          ]}
        >
          <View style={styles.metricHeader}>
            <View style={[styles.metricIcon, { backgroundColor: 'rgba(248, 113, 113, 0.18)' }]}>
              <SymbolView
                name={{ ios: 'arrow.up.right', android: 'north_east', web: 'north_east' }}
                size={13}
                tintColor="#F87171"
                fallback={<Text style={{ color: '#F87171', fontSize: 12 }}>↑</Text>}
              />
            </View>
            <Text style={[typography.caption, { color: colors.heroCardMuted }]}>Spent</Text>
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={[typography.title, { color: colors.heroCardText, marginTop: spacing.xs }]}
          >
            {previewSummary.formattedExpense}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  glowCircleTop: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    top: -45,
    right: -30,
  },
  glowCircleBottom: {
    position: 'absolute',
    width: 110,
    height: 110,
    borderRadius: 55,
    bottom: -40,
    left: -20,
  },
  topRow: {
    gap: 10,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  currencyRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  currencyChip: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  metricBox: {
    flex: 1,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
