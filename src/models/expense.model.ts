export type CurrencyCode = 'USD' | 'INR' | 'EUR' | 'GBP';

export type TransactionType = 'expense' | 'income';

export type ExpenseCategoryId =
  | 'food'
  | 'transport'
  | 'housing'
  | 'utilities'
  | 'shopping'
  | 'health'
  | 'entertainment'
  | 'salary'
  | 'other';

export interface ExpenseCategory {
  id: ExpenseCategoryId;
  label: string;
  color: string;
}

export interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  categoryId: ExpenseCategoryId;
  walletId: string;
  dateIso: string;
  note?: string;
}

export interface ExpenseSummary {
  totalBalance: number;
  totalIncome: number;
  totalExpense: number;
}
