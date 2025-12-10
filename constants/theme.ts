/**
 * Design tokens for AI Symptom Triage MVP
 * Based on UI Style Guide - shared between web and mobile
 */

import { Platform } from 'react-native';

// Color tokens
export const Colors = {
  // Base palette
  bg: '#F7FAFC',
  surface: '#FFFFFF',
  border: '#E2E8F0',
  textPrimary: '#1A202C',
  textSecondary: '#4A5568',
  muted: '#A0AEC0',
  // Brand & accent
  accent: '#2563EB',
  accentSoft: '#DBEAFE',
  // Risk levels
  riskLow: '#16A34A',
  riskMedium: '#F97316',
  riskHigh: '#DC2626',
  riskBgLow: '#DCFCE7',
  riskBgMedium: '#FFEDD5',
  riskBgHigh: '#FEE2E2',
  // Feedback & states
  success: '#16A34A',
  warning: '#F59E0B',
  error: '#DC2626',
  info: '#0EA5E9',
};

// Typography tokens
export const FontSizes = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
};

export const FontWeights = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// Spacing tokens
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
};

// Border radius tokens
export const BorderRadius = {
  sm: 6,
  md: 10,
  lg: 16,
};

// Font family
export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
