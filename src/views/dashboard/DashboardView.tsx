import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ScreenContainer } from '@/components';
import { useAppTheme } from '@/theme';
import type { DashboardViewModel } from '@/viewmodels';

interface DashboardViewProps {
  viewModel: DashboardViewModel;
}

/**
 * Starter Dashboard View wired to useDashboardViewModel to validate the MVVM flow.
 */
export function DashboardView({ viewModel }: DashboardViewProps) {
  const { colors, radii, spacing, typography } = useAppTheme();

  return (
    <ScreenContainer>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: spacing.xl,
          paddingVertical: spacing.lg,
          gap: spacing.xl,
        }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={[typography.label, { color: colors.primary }]}>
              OVERVIEW • {viewModel.currency}
            </Text>
            <Text style={[typography.h1, { color: colors.textPrimary, marginTop: spacing.xs }]}>
              Expense Dashboard
            </Text>
          </View>

          <Pressable
            accessibilityRole="button"
            onPress={viewModel.handleRevisitWelcome}
            style={[
              styles.resetChip,
              {
                backgroundColor: colors.surfaceMuted,
                borderRadius: radii.pill,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[typography.label, { color: colors.textSecondary }]}>Welcome</Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: colors.heroCardBg,
              borderColor: colors.heroCardBorder,
              borderRadius: radii.xxl,
              padding: spacing.xl,
            },
          ]}
        >
          <Text style={[typography.caption, { color: colors.heroCardMuted }]}>
            Current Balance
          </Text>
          <Text style={[typography.display, { color: colors.heroCardText, marginTop: spacing.xs }]}>
            {viewModel.formattedBalance}
          </Text>
          <View style={[styles.summaryStats, { marginTop: spacing.lg }]}>
            <View style={{ flex: 1 }}>
              <Text style={[typography.caption, { color: colors.heroCardMuted }]}>Income</Text>
              <Text style={[typography.title, { color: '#34D399', marginTop: 2 }]}>
                {viewModel.formattedIncome}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[typography.caption, { color: colors.heroCardMuted }]}>Expenses</Text>
              <Text style={[typography.title, { color: '#F87171', marginTop: 2 }]}>
                {viewModel.formattedExpense}
              </Text>
            </View>
          </View>
        </View>

        <View style={{ gap: spacing.md }}>
          <Text style={[typography.title, { color: colors.textPrimary }]}>
            Sample Transactions
          </Text>

          {viewModel.isLoading ? (
            <ActivityIndicator color={colors.primary} style={{ marginVertical: spacing.xl }} />
          ) : (
            viewModel.transactions.map((tx) => (
              <View
                key={tx.id}
                style={[
                  styles.txRow,
                  {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                    borderRadius: radii.lg,
                    padding: spacing.lg,
                  },
                ]}
              >
                <View style={{ flex: 1 }}>
                  <Text style={[typography.bodyMedium, { color: colors.textPrimary }]}>
                    {tx.title}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textMuted, marginTop: 2 }]}>
                    {tx.categoryId.toUpperCase()} • {tx.formattedDate}
                  </Text>
                </View>
                <Text
                  style={[
                    typography.title,
                    { color: tx.type === 'income' ? colors.income : colors.expense },
                  ]}
                >
                  {tx.formattedAmount}
                </Text>
              </View>
            ))
          )}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  resetChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
  },
  summaryCard: {
    borderWidth: 1,
  },
  summaryStats: {
    flexDirection: 'row',
    gap: 16,
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
  },
});
