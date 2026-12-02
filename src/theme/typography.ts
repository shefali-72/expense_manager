import { Platform, type TextStyle } from 'react-native';

const fontSans = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
});

export const typography: Record<
  'display' | 'h1' | 'h2' | 'title' | 'body' | 'bodyMedium' | 'caption' | 'label',
  TextStyle
> = {
  display: {
    fontFamily: fontSans,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: '700',
    letterSpacing: -0.6,
  },
  h1: {
    fontFamily: fontSans,
    fontSize: 26,
    lineHeight: 32,
    fontWeight: '700',
    letterSpacing: -0.4,
  },
  h2: {
    fontFamily: fontSans,
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
  title: {
    fontFamily: fontSans,
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '600',
  },
  body: {
    fontFamily: fontSans,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '400',
  },
  bodyMedium: {
    fontFamily: fontSans,
    fontSize: 15,
    lineHeight: 22,
    fontWeight: '500',
  },
  caption: {
    fontFamily: fontSans,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
  },
  label: {
    fontFamily: fontSans,
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
};
