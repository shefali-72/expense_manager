import type { CurrencyCode } from './expense.model';

export interface WalletAccount {
  id: string;
  name: string;
  currency: CurrencyCode;
  initialBalance: number;
}
