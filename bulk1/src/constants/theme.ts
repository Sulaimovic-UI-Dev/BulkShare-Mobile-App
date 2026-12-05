/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://unistyl.es/), etc.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const BulkShareColors = {
  cream: '#F7EFE5',
  forest: '#07583C',
  forestDark: '#00462F',
  forestLight: '#1C6A46',
  orange: '#F58220',
  orangeDark: '#A84F08',
  warning: '#FDEBD3',
  sage: '#E4F0C3',
  surface: '#FFFCF6',
  surfaceMuted: '#EEF0E8',
  text: '#1F251F',
  muted: '#5F6C61',
  border: '#D7E1D2',
  white: '#FFFFFF',
} as const;

export const Colors = {
  light: {
    text: BulkShareColors.text,
    background: BulkShareColors.cream,
    backgroundElement: BulkShareColors.surface,
    backgroundSelected: BulkShareColors.sage,
    textSecondary: BulkShareColors.muted,
  },
  dark: {
    text: BulkShareColors.cream,
    background: BulkShareColors.forestDark,
    backgroundElement: BulkShareColors.forest,
    backgroundSelected: BulkShareColors.forestLight,
    textSecondary: '#CBD8CC',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Typography = {
  display: 36,
  title: 28,
  heading: 22,
  body: 16,
  label: 14,
  caption: 12,
  weightRegular: '400',
  weightMedium: '500',
  weightSemibold: '600',
  weightBold: '700',
} as const;

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
  screen: 20,
  card: 16,
} as const;

export const Radii = {
  small: 8,
  medium: 12,
  large: 18,
  extraLarge: 24,
  pill: 999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
