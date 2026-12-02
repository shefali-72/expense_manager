import { useColorScheme } from 'react-native';
import { darkColors, lightColors, type ColorSchemeMode, type ThemeColors } from './colors';
import { radii, spacing } from './spacing';
import { typography } from './typography';

export interface AppTheme {
  mode: ColorSchemeMode;
  colors: ThemeColors;
  spacing: typeof spacing;
  radii: typeof radii;
  typography: typeof typography;
}

/**
 * Returns theme tokens adapted to the active OS color scheme.
 */
export function useAppTheme(): AppTheme {
  const scheme = useColorScheme();
  const mode: ColorSchemeMode = scheme === 'dark' ? 'dark' : 'light';

  return {
    mode,
    colors: mode === 'dark' ? darkColors : lightColors,
    spacing,
    radii,
    typography,
  };
}

export { darkColors, lightColors, radii, spacing, typography };
export type { ColorSchemeMode, ThemeColors };
