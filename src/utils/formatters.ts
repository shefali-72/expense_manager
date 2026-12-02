import type { CurrencyCode } from '@/models';

const CURRENCY_CONFIG: Record<CurrencyCode, { symbol: string; locale: string }> = {
  USD: { symbol: '$', locale: 'en-US' },
  INR: { symbol: '₹', locale: 'en-IN' },
  EUR: { symbol: '€', locale: 'de-DE' },
  GBP: { symbol: '£', locale: 'en-GB' },
};

/**
 * Formats a numeric amount using the specified currency code.
 */
export function formatCurrency(amount: number, currency: CurrencyCode): string {
  const { symbol, locale } = CURRENCY_CONFIG[currency];
  try {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(amount);
  } catch {
    const abs = Math.abs(amount).toFixed(2);
    return amount < 0 ? `-${symbol}${abs}` : `${symbol}${abs}`;
  }
}

/**
 * Formats an ISO date string into a concise display label (e.g. "Dec 2").
 */
export function formatShortDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
