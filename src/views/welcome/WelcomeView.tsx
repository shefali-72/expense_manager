import { SymbolView } from 'expo-symbols';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton, ScreenContainer } from '@/components';
import { useAppTheme } from '@/theme';
import type { WelcomeViewModel } from '@/viewmodels';
import { WelcomeHeroCard } from './components/WelcomeHeroCard';
import { WelcomeSlideList } from './components/WelcomeSlideList';

interface WelcomeViewProps {
  viewModel: WelcomeViewModel;
}

/**
 * Pure View for the Expense Manager Welcome screen.
 * Delegates all state and user actions to the provided WelcomeViewModel.
 */
export function WelcomeView({ viewModel }: WelcomeViewProps) {
  const { colors, radii, spacing, typography } = useAppTheme();

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          {
            paddingHorizontal: spacing.xl,
            paddingTop: spacing.md,
            paddingBottom: spacing.xl,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View style={styles.brandGroup}>
            <View
              style={[
                styles.brandIcon,
                {
                  backgroundColor: colors.primarySoft,
                  borderRadius: radii.md,
                },
              ]}
            >
              <SymbolView
                name={{
                  ios: 'wallet.bifold.fill',
                  android: 'account_balance_wallet',
                  web: 'account_balance_wallet',
                }}
                size={20}
                tintColor={colors.primary}
                fallback={<Text style={[typography.title, { color: colors.primary }]}>$</Text>}
              />
            </View>
            <View>
              <Text style={[typography.title, { color: colors.textPrimary }]}>SpendFlow</Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                Expense Manager
              </Text>
            </View>
          </View>

          {!viewModel.isLastSlide ? (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Skip welcome"
              onPress={viewModel.handleSkip}
              hitSlop={8}
              style={({ pressed }) => [
                styles.skipButton,
                {
                  backgroundColor: pressed ? colors.borderSubtle : colors.surfaceMuted,
                  borderRadius: radii.pill,
                },
              ]}
            >
              <Text style={[typography.label, { color: colors.textSecondary }]}>Skip</Text>
            </Pressable>
          ) : null}
        </View>

        <View style={{ marginTop: spacing.xxl }}>
          <Text style={[typography.display, { color: colors.textPrimary }]}>
            Take charge of every rupee and dollar.
          </Text>
          <Text
            style={[
              typography.body,
              { color: colors.textSecondary, marginTop: spacing.sm },
            ]}
          >
            Track spending, monitor cash flow, and build mindful money habits in one calm space.
          </Text>
        </View>

        <View style={{ marginTop: spacing.xl }}>
          <WelcomeHeroCard
            previewSummary={viewModel.previewSummary}
            currencyOptions={viewModel.currencyOptions}
            selectedCurrency={viewModel.selectedCurrency}
            onSelectCurrency={viewModel.selectCurrency}
          />
        </View>

        <View style={{ marginTop: spacing.xl }}>
          <WelcomeSlideList
            slides={viewModel.slides}
            activeIndex={viewModel.activeSlideIndex}
            onChangeIndex={viewModel.setActiveSlideIndex}
          />
        </View>

        <View style={[styles.footer, { marginTop: spacing.xxl }]}>
          <PrimaryButton
            label={viewModel.ctaLabel}
            onPress={viewModel.handlePrimaryAction}
            icon={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }}
          />
          <Text
            style={[
              typography.caption,
              styles.footerNote,
              { color: colors.textMuted, marginTop: spacing.md },
            ]}
          >
            Currency preference can be updated anytime in settings
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brandGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  brandIcon: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  skipButton: {
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  footer: {
    width: '100%',
  },
  footerNote: {
    textAlign: 'center',
  },
});
