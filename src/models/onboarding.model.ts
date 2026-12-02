import type { SymbolViewProps } from 'expo-symbols';
import type { CurrencyCode } from './expense.model';

export interface CurrencyOption {
  code: CurrencyCode;
  label: string;
  symbol: string;
}

export interface WelcomeFeatureSlide {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: Extract<SymbolViewProps['name'], { ios?: unknown }>;
  accentColor: string;
}

export interface OnboardingPreferences {
  hasCompletedWelcome: boolean;
  preferredCurrency: CurrencyCode;
}
