import { router } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import type { CurrencyCode, CurrencyOption, WelcomeFeatureSlide } from '@/models';
import { onboardingService } from '@/services';
import { formatCurrency } from '@/utils';

export interface WelcomePreviewSummary {
  formattedBalance: string;
  formattedIncome: string;
  formattedExpense: string;
}

export interface WelcomeViewModel {
  slides: WelcomeFeatureSlide[];
  activeSlideIndex: number;
  isLastSlide: boolean;
  ctaLabel: string;
  currencyOptions: CurrencyOption[];
  selectedCurrency: CurrencyCode;
  previewSummary: WelcomePreviewSummary;
  setActiveSlideIndex: (index: number) => void;
  selectCurrency: (currency: CurrencyCode) => void;
  handlePrimaryAction: () => number | null;
  handleSkip: () => void;
}

const PREVIEW_AMOUNTS: Record<CurrencyCode, { balance: number; income: number; expense: number }> = {
  USD: { balance: 3987.5, income: 4200, expense: 212.5 },
  INR: { balance: 74250, income: 92000, expense: 17750 },
  EUR: { balance: 3460.2, income: 3850, expense: 389.8 },
  GBP: { balance: 2940.8, income: 3250, expense: 309.2 },
};

/**
 * ViewModel for the Welcome screen.
 * Encapsulates carousel state, preferred currency selection, formatted preview values,
 * and onboarding navigation commands.
 */
export function useWelcomeViewModel(): WelcomeViewModel {
  const slides = useMemo(() => onboardingService.getSlides(), []);
  const currencyOptions = useMemo(() => onboardingService.getCurrencyOptions(), []);

  const [activeSlideIndex, setActiveSlideIndexState] = useState(0);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>(
    () => onboardingService.getPreferences().preferredCurrency
  );

  const isLastSlide = activeSlideIndex >= slides.length - 1;
  const ctaLabel = isLastSlide ? 'Get Started' : 'Continue';

  const previewSummary = useMemo<WelcomePreviewSummary>(() => {
    const sample = PREVIEW_AMOUNTS[selectedCurrency];
    return {
      formattedBalance: formatCurrency(sample.balance, selectedCurrency),
      formattedIncome: formatCurrency(sample.income, selectedCurrency),
      formattedExpense: formatCurrency(sample.expense, selectedCurrency),
    };
  }, [selectedCurrency]);

  const setActiveSlideIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(index, slides.length - 1));
      setActiveSlideIndexState(clamped);
    },
    [slides.length]
  );

  const selectCurrency = useCallback((currency: CurrencyCode) => {
    onboardingService.setPreferredCurrency(currency);
    setSelectedCurrency(currency);
  }, []);

  const navigateToDashboard = useCallback(() => {
    onboardingService.completeWelcome();
    router.replace('/dashboard');
  }, []);

  const handlePrimaryAction = useCallback((): number | null => {
    if (!isLastSlide) {
      const nextIndex = activeSlideIndex + 1;
      setActiveSlideIndexState(nextIndex);
      return nextIndex;
    }
    navigateToDashboard();
    return null;
  }, [activeSlideIndex, isLastSlide, navigateToDashboard]);

  const handleSkip = useCallback(() => {
    navigateToDashboard();
  }, [navigateToDashboard]);

  return {
    slides,
    activeSlideIndex,
    isLastSlide,
    ctaLabel,
    currencyOptions,
    selectedCurrency,
    previewSummary,
    setActiveSlideIndex,
    selectCurrency,
    handlePrimaryAction,
    handleSkip,
  };
}
