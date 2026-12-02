import type { ExpenseItem, ExpenseSummary } from '@/models';

export interface IExpenseRepository {
  getAll(): Promise<ExpenseItem[]>;
  add(item: Omit<ExpenseItem, 'id'>): Promise<ExpenseItem>;
  remove(id: string): Promise<void>;
  getSummary(): Promise<ExpenseSummary>;
}

const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: 'exp-1',
    title: 'Monthly Salary',
    amount: 4200,
    type: 'income',
    categoryId: 'salary',
    walletId: 'wallet-main',
    dateIso: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'exp-2',
    title: 'Groceries & Market',
    amount: 148.5,
    type: 'expense',
    categoryId: 'food',
    walletId: 'wallet-main',
    dateIso: '2026-12-01T17:30:00.000Z',
  },
  {
    id: 'exp-3',
    title: 'City Metro Pass',
    amount: 64.0,
    type: 'expense',
    categoryId: 'transport',
    walletId: 'wallet-main',
    dateIso: '2026-12-02T08:15:00.000Z',
  },
];

/**
 * In-memory repository implementation used until persistent storage (e.g. SQLite) is wired.
 */
class InMemoryExpenseRepository implements IExpenseRepository {
  private items: ExpenseItem[] = [...INITIAL_EXPENSES];

  async getAll(): Promise<ExpenseItem[]> {
    return [...this.items].sort(
      (a, b) => new Date(b.dateIso).getTime() - new Date(a.dateIso).getTime()
    );
  }

  async add(item: Omit<ExpenseItem, 'id'>): Promise<ExpenseItem> {
    const created: ExpenseItem = {
      ...item,
      id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    };
    this.items = [created, ...this.items];
    return created;
  }

  async remove(id: string): Promise<void> {
    this.items = this.items.filter((item) => item.id !== id);
  }

  async getSummary(): Promise<ExpenseSummary> {
    return this.items.reduce<ExpenseSummary>(
      (acc, item) => {
        if (item.type === 'income') {
          acc.totalIncome += item.amount;
          acc.totalBalance += item.amount;
        } else {
          acc.totalExpense += item.amount;
          acc.totalBalance -= item.amount;
        }
        return acc;
      },
      { totalBalance: 0, totalIncome: 0, totalExpense: 0 }
    );
  }
}

export const expenseRepository: IExpenseRepository = new InMemoryExpenseRepository();
