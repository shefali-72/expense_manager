export type ColorSchemeMode = 'light' | 'dark';

export interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;
  border: string;
  borderSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  textInverse: string;
  primary: string;
  primaryPressed: string;
  primarySoft: string;
  accent: string;
  income: string;
  incomeSoft: string;
  expense: string;
  expenseSoft: string;
  heroCardBg: string;
  heroCardBorder: string;
  heroCardText: string;
  heroCardMuted: string;
}

export const lightColors: ThemeColors = {
  background: '#F6F9F8',
  backgroundSecondary: '#EDF3F1',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#EFF4F2',
  border: '#DCE5E1',
  borderSubtle: '#EAF0ED',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',
  primary: '#0F766E',
  primaryPressed: '#0D5E58',
  primarySoft: '#CCFBF1',
  accent: '#14B8A6',
  income: '#10B981',
  incomeSoft: '#D1FAE5',
  expense: '#EF4444',
  expenseSoft: '#FEE2E2',
  heroCardBg: '#0B2B29',
  heroCardBorder: '#164A46',
  heroCardText: '#F8FAFC',
  heroCardMuted: '#99C2BD',
};

export const darkColors: ThemeColors = {
  background: '#091113',
  backgroundSecondary: '#101C1F',
  surface: '#132125',
  surfaceElevated: '#182A2F',
  surfaceMuted: '#16262B',
  border: '#21363C',
  borderSubtle: '#1A2B30',
  textPrimary: '#F1F5F9',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  textInverse: '#091113',
  primary: '#14B8A6',
  primaryPressed: '#0D9488',
  primarySoft: '#123836',
  accent: '#2DD4BF',
  income: '#34D399',
  incomeSoft: '#0F382B',
  expense: '#F87171',
  expenseSoft: '#3B181B',
  heroCardBg: '#0F2928',
  heroCardBorder: '#1E4D4A',
  heroCardText: '#F8FAFC',
  heroCardMuted: '#93C5BF',
};
