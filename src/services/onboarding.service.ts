import type {
  CurrencyCode,
  CurrencyOption,
  OnboardingPreferences,
  WelcomeFeatureSlide,
} from '@/models';

const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: 'USD', label: 'US Dollar', symbol: '$' },
  { code: 'INR', label: 'Indian Rupee', symbol: '₹' },
  { code: 'EUR', label: 'Euro', symbol: '€' },
  { code: 'GBP', label: 'British Pound', symbol: '£' },
];

const WELCOME_SLIDES: WelcomeFeatureSlide[] = [
  {
    id: 'track-expenses',
    badge: 'QUICK LOGGING',
    title: 'Capture every expense in seconds',
    description:
      'Record daily purchases, recurring bills, and income with clean categories and zero clutter.',
    icon: {
      ios: 'wallet.pass.fill',
      android: 'account_balance_wallet',
      web: 'account_balance_wallet',
    },
    accentColor: '#14B8A6',
  },
  {
    id: 'smart-insights',
    badge: 'CLEAR INSIGHTS',
    title: 'See where your money goes',
    description:
      'Spot monthly trends, balance inflows against spending, and keep your budgets effortlessly on track.',
    icon: {
      ios: 'chart.pie.fill',
      android: 'pie_chart',
      web: 'pie_chart',
    },
    accentColor: '#0EA5E9',
  },
  {
    id: 'private-control',
    badge: 'YOUR DATA',
    title: 'Built around privacy and clarity',
    description:
      'Choose your preferred currency, organize multiple wallets, and stay in complete control of your ledger.',
    icon: {
      ios: 'lock.shield.fill',
      android: 'shield',
      web: 'shield',
    },
    accentColor: '#10B981',
  },
];

class OnboardingService {
  private preferences: OnboardingPreferences = {
    hasCompletedWelcome: false,
    preferredCurrency: 'USD',
  };

  getSlides(): WelcomeFeatureSlide[] {
    return WELCOME_SLIDES;
  }

  getCurrencyOptions(): CurrencyOption[] {
    return CURRENCY_OPTIONS;
  }

  getPreferences(): OnboardingPreferences {
    return { ...this.preferences };
  }

  setPreferredCurrency(currency: CurrencyCode): OnboardingPreferences {
    this.preferences = {
      ...this.preferences,
      preferredCurrency: currency,
    };
    return this.getPreferences();
  }

  completeWelcome(): OnboardingPreferences {
    this.preferences = {
      ...this.preferences,
      hasCompletedWelcome: true,
    };
    return this.getPreferences();
  }

  resetWelcome(): OnboardingPreferences {
    this.preferences = {
      ...this.preferences,
      hasCompletedWelcome: false,
    };
    return this.getPreferences();
  }
}

export const onboardingService = new OnboardingService();
