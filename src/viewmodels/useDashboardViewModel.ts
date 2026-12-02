import { router } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import type { CurrencyCode, ExpenseItem } from '@/models';
import { expenseRepository, onboardingService } from '@/services';
import { formatCurrency, formatShortDate } from '@/utils';

export interface DashboardTransactionRow {
  id: string;
  title: string;
  formattedAmount: string;
  type: ExpenseItem['type'];
  categoryId: ExpenseItem['categoryId'];
  formattedDate: string;
}

export interface DashboardViewModel {
  isLoading: boolean;
  currency: CurrencyCode;
  formattedBalance: string;
  formattedIncome: string;
  formattedExpense: string;
  transactions: DashboardTransactionRow[];
  handleRevisitWelcome: () => void;
}

/**
 * Starter ViewModel for the Dashboard screen, demonstrating MVVM data flow
 * from ExpenseRepository and OnboardingService into formatted UI state.
 */
export function useDashboardViewModel(): DashboardViewModel {
  const [isLoading, setIsLoading] = useState(true);
  const [currency] = useState<CurrencyCode>(
    () => onboardingService.getPreferences().preferredCurrency
  );
  const [formattedBalance, setFormattedBalance] = useState(() => formatCurrency(0, currency));
  const [formattedIncome, setFormattedIncome] = useState(() => formatCurrency(0, currency));
  const [formattedExpense, setFormattedExpense] = useState(() => formatCurrency(0, currency));
  const [transactions, setTransactions] = useState<DashboardTransactionRow[]>([]);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      try {
        const [summary, items] = await Promise.all([
          expenseRepository.getSummary(),
          expenseRepository.getAll(),
        ]);

        if (!isMounted) {
          return;
        }

        setFormattedBalance(formatCurrency(summary.totalBalance, currency));
        setFormattedIncome(formatCurrency(summary.totalIncome, currency));
        setFormattedExpense(formatCurrency(summary.totalExpense, currency));
        setTransactions(
          items.map((item) => ({
            id: item.id,
            title: item.title,
            formattedAmount: `${item.type === 'income' ? '+' : '-'}${formatCurrency(
              item.amount,
              currency
            )}`,
            type: item.type,
            categoryId: item.categoryId,
            formattedDate: formatShortDate(item.dateIso),
          }))
        );
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, [currency]);

  const handleRevisitWelcome = useCallback(() => {
    onboardingService.resetWelcome();
    router.replace('/');
  }, []);

  return {
    isLoading,
    currency,
    formattedBalance,
    formattedIncome,
    formattedExpense,
    transactions,
    handleRevisitWelcome,
  };
}
